import { Search, QrCode, Mic, ArrowUp } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'
import './MainSearch.css'

interface Props {
  value: string
  onChange: (value: string) => void
  onSubmit?: () => void
}

export function MainSearch({ value, onChange, onSubmit }: Props) {
  const [focused, setFocused] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && onSubmit) onSubmit()
  }

  return (
    <div className={`ms ${focused ? 'ms--focused' : ''}`}>
      <Search className="ms-search-icon" size={20} />
      <input
        ref={inputRef}
        type="text"
        className="ms-input"
        placeholder="Rechercher CIE, SODECI, CNPS, Canal+, une école..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onKeyDown={handleKeyDown}
        aria-label="Rechercher un service"
      />
      <div className="ms-actions">
        <button type="button" className="ms-action-btn" aria-label="Scanner un QR code">
          <QrCode size={20} />
        </button>
        <button type="button" className="ms-action-btn" aria-label="Recherche vocale">
          <Mic size={20} />
        </button>
        <button
          type="button"
          className="ms-submit"
          aria-label="Lancer la recherche"
          onClick={onSubmit}
        >
          <ArrowUp size={20} />
        </button>
      </div>
    </div>
  )
}
