import { ChevronRight } from 'lucide-react'
import type { Service } from '../types'
import { ServiceLogo } from './ServiceLogo'
import './PopularServices.css'

interface Props {
  services: Service[]
  onSelect: (service: Service) => void
}

export function PopularServices({ services, onSelect }: Props) {
  if (services.length === 0) return null

  return (
    <section className="ps">
      <h2 className="ps-title">Services populaires</h2>
      <div className="ps-grid">
        {services.map((s) => (
          <button
            type="button"
            className={`ps-card ${s.isGroup ? 'ps-card--group' : ''}`}
            key={s.id}
            onClick={() => onSelect(s)}
          >
            <ServiceLogo service={s} size={40} />
            <div className="ps-info">
              <strong>{s.name}</strong>
              <span>{s.description}</span>
            </div>
            {s.isGroup && <ChevronRight size={14} className="ps-group-icon" />}
          </button>
        ))}
      </div>
    </section>
  )
}
