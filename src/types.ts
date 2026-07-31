import type { LucideIcon } from 'lucide-react'

export interface Category {
  id: string
  name: string
  icon: LucideIcon
}

export interface Service {
  id: string
  name: string
  description: string
  categoryId: string
  keywords: string[]
  logo?: string
  icon?: LucideIcon
  isPopular?: boolean
  lastUsedAt?: string
  isGroup?: boolean
  children?: Service[]
}

export type SearchResult =
  | { type: 'service'; service: Service }
  | { type: 'category'; category: Category; count: number }
