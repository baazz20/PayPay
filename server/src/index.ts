import express from 'express'
import cors from 'cors'
import paymentRoutes from './routes/payments.js'

const app = express()
const PORT = 4000

app.use(cors())
app.use(express.json())

app.use('/api/payments', paymentRoutes)

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() })
})

app.listen(PORT, () => {
  console.log(`PayPay API running on http://localhost:${PORT}`)
})
