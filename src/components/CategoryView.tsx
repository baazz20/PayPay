import { ArrowLeft } from 'lucide-react'
import { getServicesByCategory, getCategoryName } from '../data'
import { ServiceLogo } from './ServiceLogo'
import type { Service } from '../types'
import './CategoryView.css'

interface Props {
  onSelect: (service: Service) => void
  onBack: () => void
  initialCategory?: string
}

export function CategoryView({ onSelect, onBack, initialCategory }: Props) {
  const grouped = getServicesByCategory()
  const filtered = initialCategory
    ? grouped.filter((g) => g.category.id === initialCategory)
    : grouped

  const title = initialCategory
    ? getCategoryName(initialCategory)
    : 'Tous les services'

  return (
    <div className="cv">
      <div className="cv-header">
        <button type="button" className="cv-back" onClick={onBack} aria-label="Retour">
          <ArrowLeft size={20} />
        </button>
        <h1 className="cv-title">{title}</h1>
      </div>

      {filtered.map(({ category, services }) => {
        const Icon = category.icon
        return (
          <section className="cv-group" key={category.id}>
            <h2 className="cv-group-title">
              <Icon size={18} />
              {category.name}
            </h2>
            <div className="cv-grid">
              {services.flatMap((s) => {
                const items = s.isGroup && s.children ? s.children : [s]
                return items.map((child) => (
                  <button
                    type="button"
                    className="cv-card"
                    key={child.id}
                    onClick={() => onSelect(child)}
                  >
                    <ServiceLogo service={child} size={40} />
                    <div className="cv-card-info">
                      <strong>{child.name}</strong>
                      <span>{child.description}</span>
                    </div>
                  </button>
                ))
              })}
            </div>
          </section>
        )
      })}
    </div>
  )
}
