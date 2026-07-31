import { Router, type Request, type Response } from 'express'
import { getFlow, paymentFlows } from '../data/flows.js'

const router = Router()

interface PaymentRecord {
  id: string
  serviceId: string
  fields: Record<string, string>
  status: 'pending' | 'confirmed' | 'failed'
  createdAt: string
}

const payments = new Map<string, PaymentRecord>()

function generateId(): string {
  return `PAY-${Date.now()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`
}

router.get('/flows', (_req: Request, res: Response) => {
  res.json(paymentFlows)
})

router.get('/flow/:serviceId', (req: Request, res: Response) => {
  const flow = getFlow(req.params.serviceId)
  if (!flow) {
    res.status(404).json({ error: 'Service non trouvé' })
    return
  }
  res.json(flow)
})

router.post('/validate', (req: Request, res: Response) => {
  const { serviceId, fields } = req.body as { serviceId: string; fields: Record<string, string> }
  const flow = getFlow(serviceId)
  if (!flow) {
    res.status(404).json({ error: 'Service non trouvé' })
    return
  }

  const errors: { field: string; message: string }[] = []
  for (const f of flow.fields) {
    if (f.required && !fields[f.name]?.trim()) {
      errors.push({ field: f.name, message: `${f.label} est requis` })
    }
  }

  if (errors.length > 0) {
    res.json({ valid: false, errors })
    return
  }

  res.json({
    valid: true,
    summary: {
      serviceId,
      fields,
      total: fields.amount ? parseInt(fields.amount) : undefined,
    },
  })
})

router.post('/confirm', (req: Request, res: Response) => {
  const { serviceId, fields } = req.body as { serviceId: string; fields: Record<string, string> }
  const flow = getFlow(serviceId)
  if (!flow) {
    res.status(404).json({ error: 'Service non trouvé' })
    return
  }

  const id = generateId()
  const record: PaymentRecord = {
    id,
    serviceId,
    fields,
    status: 'confirmed',
    createdAt: new Date().toISOString(),
  }
  payments.set(id, record)

  res.json({
    success: true,
    payment: {
      id: record.id,
      serviceName: flow.title,
      amount: fields.amount ? parseInt(fields.amount) : undefined,
      status: record.status,
      date: record.createdAt,
    },
  })
})

router.get('/receipt/:id', (req: Request, res: Response) => {
  const payment = payments.get(req.params.id)
  if (!payment) {
    res.status(404).json({ error: 'Paiement non trouvé' })
    return
  }

  const flow = getFlow(payment.serviceId)
  res.json({
    id: payment.id,
    service: flow?.title ?? payment.serviceId,
    amount: payment.fields.amount ? parseInt(payment.fields.amount) : undefined,
    status: payment.status,
    date: payment.createdAt,
    reference: payment.fields.reference ?? payment.fields.matricule ?? 'N/A',
  })
})

export default router
