import { useState } from 'react'
import type { Service } from '../types'
import './ServiceLogo.css'

interface Props {
  service: Service
  size?: number
}

export function ServiceLogo({ service, size = 40 }: Props) {
  const [imageError, setImageError] = useState(false)
  const Icon = service.icon

  const style = { width: size, height: size }

  if (service.logo && !imageError) {
    return (
      <div className="sl" style={style}>
        <img
          src={service.logo}
          alt={`Logo ${service.name}`}
          onError={() => setImageError(true)}
        />
      </div>
    )
  }

  if (Icon) {
    return (
      <div className="sl sl--icon" style={style}>
        <Icon size={size * 0.55} strokeWidth={1.6} />
      </div>
    )
  }

  return (
    <div className="sl sl--fallback" style={style}>
      {service.name.slice(0, 2)}
    </div>
  )
}
