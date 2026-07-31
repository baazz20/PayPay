import { Zap, Droplets, Tv, Landmark } from 'lucide-react'
import './QuickSuggestions.css'

interface Suggestion {
  label: string
  icon: React.ElementType
  query: string
}

const suggestions: Suggestion[] = [
  { label: 'Facture CIE', icon: Zap, query: 'CIE' },
  { label: 'Facture SODECI', icon: Droplets, query: 'SODECI' },
  { label: 'Canal+', icon: Tv, query: 'Canal+' },
  { label: 'CNPS', icon: Landmark, query: 'CNPS' },
]

interface Props {
  onSelect: (query: string) => void
}

export function QuickSuggestions({ onSelect }: Props) {
  return (
    <div className="qs">
      {suggestions.map((s) => {
        const Icon = s.icon
        return (
          <button
            type="button"
            className="qs-chip"
            key={s.query}
            onClick={() => onSelect(s.query)}
          >
            <Icon size={14} />
            {s.label}
          </button>
        )
      })}
    </div>
  )
}
