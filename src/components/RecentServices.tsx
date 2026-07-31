import { Clock3 } from 'lucide-react'
import type { Service } from '../types'
import { ServiceLogo } from './ServiceLogo'
import './RecentServices.css'

interface Props {
  services: Service[]
  onSelect: (service: Service) => void
}

export function RecentServices({ services, onSelect }: Props) {
  if (services.length === 0) return null

  return (
    <section className="rs">
      <h2 className="rs-title">
        <Clock3 size={14} />
        Services récents
      </h2>
      <div className="rs-row">
        {services.map((s) => (
          <button
            type="button"
            className="rs-chip"
            key={s.id}
            onClick={() => onSelect(s)}
          >
            <ServiceLogo service={s} size={28} />
            <span>{s.name}</span>
          </button>
        ))}
      </div>
    </section>
  )
}
