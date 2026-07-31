import { ArrowLeft, ChevronRight } from 'lucide-react'
import type { Service } from '../types'
import './GroupView.css'

interface Props {
  group: Service
  onSelect: (service: Service) => void
  onBack: () => void
}

export function GroupView({ group, onSelect, onBack }: Props) {
  const Icon = group.icon

  return (
    <div className="gv">
      <div className="gv-header">
        <button type="button" className="gv-back" onClick={onBack} aria-label="Retour">
          <ArrowLeft size={20} />
        </button>
        <div className="gv-heading">
          {Icon && <Icon size={22} />}
          <div>
            <h1 className="gv-title">{group.name}</h1>
            <p className="gv-subtitle">{group.description}</p>
          </div>
        </div>
      </div>

      <div className="gv-list">
        {group.children?.map((child) => {
          const ChildIcon = child.icon
          return (
            <button
              type="button"
              className="gv-item"
              key={child.id}
              onClick={() => onSelect(child)}
            >
              <div className="gv-item-icon">
                {ChildIcon && <ChildIcon size={22} />}
              </div>
              <div className="gv-item-info">
                <strong>{child.name}</strong>
                <span>{child.description}</span>
              </div>
              <ChevronRight size={16} className="gv-chevron" />
            </button>
          )
        })}
      </div>
    </div>
  )
}
