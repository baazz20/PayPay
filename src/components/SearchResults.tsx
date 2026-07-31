import { Search, ChevronRight } from 'lucide-react'
import type { SearchResult } from '../types'
import { ServiceLogo } from './ServiceLogo'
import './SearchResults.css'

interface Props {
  query: string
  results: SearchResult[]
  onSelectService: (id: string) => void
  onSelectCategory: (categoryId: string) => void
  onClear: () => void
}

export function SearchResults({ query, results, onSelectService, onSelectCategory, onClear }: Props) {
  if (results.length === 0) {
    return (
      <div className="sr-empty">
        <Search size={28} className="sr-empty-icon" />
        <h3>Aucun service trouvé</h3>
        <p>Essayez avec un autre nom, une catégorie ou un numéro de référence.</p>
        <button type="button" className="sr-empty-btn" onClick={onClear}>
          Effacer la recherche
        </button>
      </div>
    )
  }

  const categories = results.filter((r): r is SearchResult & { type: 'category' } => r.type === 'category')
  const services = results.filter((r): r is SearchResult & { type: 'service' } => r.type === 'service')

  return (
    <section className="sr">
      <div className="sr-header">
        <h2>Résultats pour « {query} »</h2>
        <span className="sr-count">{results.length} résultat{results.length > 1 ? 's' : ''}</span>
      </div>

      {categories.length > 0 && (
        <div className="sr-block">
          <span className="sr-block-label">Catégories</span>
          {categories.map((r) => {
            const Icon = r.category.icon
            return (
              <button
                type="button"
                className="sr-cat"
                key={r.category.id}
                onClick={() => onSelectCategory(r.category.id)}
              >
                <div className="sr-cat-icon">
                  {Icon && <Icon size={20} />}
                </div>
                <div className="sr-cat-info">
                  <strong>{r.category.name}</strong>
                  <span>{r.count} service{r.count > 1 ? 's' : ''}</span>
                </div>
                <ChevronRight size={16} className="sr-chevron" />
              </button>
            )
          })}
        </div>
      )}

      {services.length > 0 && (
        <div className="sr-block">
          <span className="sr-block-label">Services</span>
          {services.map((r) => (
            <button
              type="button"
              className="sr-svc"
              key={r.service.id}
              onClick={() => onSelectService(r.service.id)}
            >
              <ServiceLogo service={r.service} size={36} />
              <div className="sr-svc-info">
                <strong>{r.service.name}</strong>
                <span>{r.service.description}</span>
              </div>
              <ChevronRight size={16} className="sr-chevron" />
            </button>
          ))}
        </div>
      )}
    </section>
  )
}
