import { ChevronRight } from 'lucide-react'
import type { Service } from '../types'
import { ServiceLogo } from './ServiceLogo'
import './ServiceItem.css'

interface Props {
  service: Service
  onClick?: () => void
}

export function ServiceItem({ service, onClick }: Props) {
  return (
    <button type="button" className="si" onClick={onClick}>
      <ServiceLogo service={service} size={40} />
      <div className="si-info">
        <strong>{service.name}</strong>
        <span>{service.description}</span>
      </div>
      <ChevronRight className="si-chevron" size={16} />
    </button>
  )
}
