import {
  Building2,
  Bus,
  GraduationCap,
  HeartPulse,
  Landmark,
  ReceiptText,
  ShieldCheck,
  Smartphone,
  Store,
  Tv,
  Home,
} from 'lucide-react'
import type { Category, SearchResult, Service } from './types'

export const categories: Category[] = [
  { id: 'factures', name: 'Factures', icon: ReceiptText },
  { id: 'administration', name: 'Administration', icon: Landmark },
  { id: 'education', name: 'Éducation', icon: GraduationCap },
  { id: 'sante', name: 'Santé', icon: HeartPulse },
  { id: 'transport', name: 'Transport', icon: Bus },
  { id: 'finance', name: 'Finance', icon: Building2 },
  { id: 'abonnements', name: 'Abonnements', icon: Tv },
  { id: 'commerce', name: 'Commerce', icon: Store },
  { id: 'immobilier', name: 'Immobilier', icon: Home },
  { id: 'telecom', name: 'Télécom', icon: Smartphone },
]

export const services: Service[] = [
  {
    id: 'cie',
    name: 'CIE',
    description: 'Facture d\'électricité',
    categoryId: 'factures',
    keywords: ['courant', 'électricité', 'lumière', 'edf', 'énergie'],
    logo: '/logos/cie.png',
    isPopular: true,
    lastUsedAt: '2026-07-29T14:30:00',
  },
  {
    id: 'sodeci',
    name: 'SODECI',
    description: 'Facture d\'eau',
    categoryId: 'factures',
    keywords: ['eau', 'hydraulique', 'facture eau'],
    logo: '/logos/sodeci.jpg',
    isPopular: true,
    lastUsedAt: '2026-07-28T09:15:00',
  },
  {
    id: 'canal-plus',
    name: 'Canal+',
    description: 'Abonnement TV',
    categoryId: 'abonnements',
    keywords: ['télévision', 'tv', 'chaîne', 'canal', 'décodeur', 'abonnement'],
    logo: '/logos/canalplus.png',
    isPopular: true,
  },
  {
    id: 'cnps',
    name: 'CNPS',
    description: 'Cotisations sociales',
    categoryId: 'administration',
    keywords: ['retraite', 'social', 'employé', 'employeur', 'caisse'],
    logo: '/logos/cnps.png',
    isPopular: true,
    lastUsedAt: '2026-07-27T11:00:00',
  },
  {
    id: 'cnam',
    name: 'CNAM',
    description: 'Assurance maladie',
    categoryId: 'sante',
    keywords: ['assurance', 'maladie', 'santé', 'mutuelle', 'remboursement'],
    logo: '/logos/cnam.png',
    isPopular: true,
  },
  {
    id: 'impots',
    name: 'Impôts',
    description: 'Taxes et impôts',
    categoryId: 'administration',
    keywords: ['taxe', 'dgi', 'impôt', 'fiscal', 'déclaration'],
    icon: Landmark,
    isPopular: true,
    isGroup: true,
    children: [
      {
        id: 'dgi',
        name: 'DGI',
        description: 'Direction Générale des Impôts',
        categoryId: 'administration',
        keywords: ['dgi', 'impôt', 'déclaration', 'fiscal'],
        icon: Landmark,
      },
      {
        id: 'tresor',
        name: 'Trésor Public',
        description: 'Trésor Public de Côte d\'Ivoire',
        categoryId: 'administration',
        keywords: ['trésor', 'public', 'finance', 'état'],
        icon: Landmark,
      },
      {
        id: 'mairie-abidjan',
        name: 'Mairie d\'Abidjan',
        description: 'Mairie de la ville d\'Abidjan',
        categoryId: 'administration',
        keywords: ['mairie', 'abidjan', 'taxe', 'foncier'],
        icon: Landmark,
      },
      {
        id: 'district-abidjan',
        name: 'District d\'Abidjan',
        description: 'District Autonome d\'Abidjan',
        categoryId: 'administration',
        keywords: ['district', 'abidjan', 'autonome'],
        icon: Landmark,
      },
      {
        id: 'mairie-cocody',
        name: 'Mairie de Cocody',
        description: 'Mairie de la commune de Cocody',
        categoryId: 'administration',
        keywords: ['mairie', 'cocody', 'taxe', 'foncier'],
        icon: Landmark,
      },
    ],
  },
  {
    id: 'ecole',
    name: 'Frais scolaires',
    description: 'Paiement des écoles et universités',
    categoryId: 'education',
    keywords: ['école', 'université', 'scolarité', 'étudiant', 'campus', 'inscription'],
    icon: GraduationCap,
    isPopular: true,
    isGroup: true,
    children: [
      {
        id: 'ufhb',
        name: 'Univ. Félix Houphouët',
        description: 'Université Félix Houphouët-Boigny',
        categoryId: 'education',
        keywords: ['ufhb', 'felix', 'houphouet', 'cocody'],
        icon: GraduationCap,
      },
      {
        id: 'unag',
        name: 'Univ. Nangui Abrogoua',
        description: 'Université Nangui Abrogoua',
        categoryId: 'education',
        keywords: ['unag', 'nangui', 'abrogoua'],
        icon: GraduationCap,
      },
      {
        id: 'lycee-sainte-marie',
        name: 'Lycée Sainte-Marie',
        description: 'Lycée Sainte-Marie d\'Abidjan',
        categoryId: 'education',
        keywords: ['lycee', 'sainte', 'marie', 'college'],
        icon: GraduationCap,
      },
      {
        id: 'college-mermoz',
        name: 'Collège Jean-Mermoz',
        description: 'Collège Jean-Mermoz',
        categoryId: 'education',
        keywords: ['college', 'mermoz', 'jean'],
        icon: GraduationCap,
      },
    ],
  },
  {
    id: 'sante-group',
    name: 'Santé',
    description: 'Cliniques et pharmacies',
    categoryId: 'sante',
    keywords: ['clinique', 'hôpital', 'pharmacie', 'médicament', 'docteur', 'santé'],
    icon: HeartPulse,
    isPopular: true,
    isGroup: true,
    children: [
      {
        id: 'clinique-farah',
        name: 'Clinique Farah',
        description: 'Clinique Farah Abidjan',
        categoryId: 'sante',
        keywords: ['farah', 'clinique', 'medical'],
        icon: HeartPulse,
      },
      {
        id: 'clinique-avicenne',
        name: 'Clinique Avicenne',
        description: 'Clinique Avicenne',
        categoryId: 'sante',
        keywords: ['avicenne', 'clinique', 'medical'],
        icon: HeartPulse,
      },
      {
        id: 'polyclinique-atto',
        name: 'Polyclinique Atto',
        description: 'Polyclinique Atto',
        categoryId: 'sante',
        keywords: ['atto', 'polyclinique', 'medical'],
        icon: HeartPulse,
      },
      {
        id: 'pharmacie-plateau',
        name: 'Pharmacie du Plateau',
        description: 'Pharmacie du Plateau',
        categoryId: 'sante',
        keywords: ['pharmacie', 'plateau', 'medicament'],
        icon: HeartPulse,
      },
    ],
  },
  {
    id: 'assurance',
    name: 'Assurance',
    description: 'Primes d\'assurance',
    categoryId: 'finance',
    keywords: ['assurance', 'prime', 'couverture', 'risque'],
    icon: ShieldCheck,
    isPopular: true,
    isGroup: true,
    children: [
      {
        id: 'nsia',
        name: 'NSIA Assurances',
        description: 'NSIA Assurances',
        categoryId: 'finance',
        keywords: ['nsia', 'assurance', 'prime'],
        icon: ShieldCheck,
      },
      {
        id: 'sunu',
        name: 'SUNU Assurances',
        description: 'SUNU Assurances',
        categoryId: 'finance',
        keywords: ['sunu', 'assurance', 'prime'],
        icon: ShieldCheck,
      },
      {
        id: 'gras-savoye',
        name: 'Gras Savoye',
        description: 'Gras Savoye Assurances',
        categoryId: 'finance',
        keywords: ['gras', 'savoye', 'assurance'],
        icon: ShieldCheck,
      },
    ],
  },
  {
    id: 'internet',
    name: 'Internet',
    description: 'Forfaits internet et mobile',
    categoryId: 'telecom',
    keywords: ['forfait', 'mobile', 'data', 'wifi', 'connexion', 'téléphone'],
    icon: Smartphone,
    isPopular: true,
  },
  {
    id: 'loyer',
    name: 'Loyer',
    description: 'Paiement immobilier',
    categoryId: 'immobilier',
    keywords: ['logement', 'location', 'appartement', 'maison', 'bail'],
    icon: Building2,
    isPopular: true,
  },
  {
    id: 'transport-group',
    name: 'Transport',
    description: 'Bus, taxi, train',
    categoryId: 'transport',
    keywords: ['bus', 'taxi', 'train', 'voyage', 'déplacement', 'sotra'],
    icon: Bus,
    isGroup: true,
    children: [
      {
        id: 'sotra',
        name: 'SOTRA',
        description: 'Société de Transport Abidjanais',
        categoryId: 'transport',
        keywords: ['sotra', 'bus', 'transport', 'abidjan'],
        icon: Bus,
      },
      {
        id: 'abidjan-taxi',
        name: 'Abidjan Taxi',
        description: 'Taxi Abidjan',
        categoryId: 'transport',
        keywords: ['taxi', 'abidjan', 'transport'],
        icon: Bus,
      },
    ],
  },
  {
    id: 'commerce',
    name: 'Commerçants',
    description: 'Boutiques et services',
    categoryId: 'commerce',
    keywords: ['boutique', 'magasin', 'commerce', 'paiement'],
    icon: Store,
  },
]

function flattenAllServices(): Service[] {
  const flat: Service[] = []
  for (const s of services) {
    flat.push(s)
    if (s.children) flat.push(...s.children)
  }
  return flat
}

export const popularServices = services.filter((s) => s.isPopular)

export function filterServices(query: string): Service[] {
  const q = query.trim().toLowerCase()
  if (!q) return services
  const all = flattenAllServices()
  return all.filter(
    (s) =>
      s.name.toLowerCase().includes(q) ||
      s.description.toLowerCase().includes(q) ||
      getCategoryName(s.categoryId).toLowerCase().includes(q) ||
      s.keywords?.some((k) => k.toLowerCase().includes(q)),
  )
}

export function searchAll(query: string): SearchResult[] {
  const q = query.trim().toLowerCase()
  if (!q) return []

  const results: SearchResult[] = []

  const matchedCategories = categories.filter(
    (c) =>
      c.name.toLowerCase().includes(q) ||
      c.id.toLowerCase().includes(q),
  )

  for (const cat of matchedCategories) {
    const catServices = services.filter((s) => s.categoryId === cat.id)
    let count = catServices.length
    for (const s of catServices) {
      if (s.children) count += s.children.length
    }
    results.push({ type: 'category', category: cat, count })
  }

  const matchedServices = filterServices(query)
  for (const s of matchedServices) {
    if (!results.some((r) => r.type === 'service' && r.service.id === s.id)) {
      results.push({ type: 'service', service: s })
    }
  }

  return results
}

export function getRecentServices(): Service[] {
  const flat = flattenAllServices()
  return flat
    .filter((s) => s.lastUsedAt && !s.isGroup)
    .sort(
      (a, b) =>
        new Date(b.lastUsedAt!).getTime() - new Date(a.lastUsedAt!).getTime(),
    )
    .slice(0, 4)
}

export function getCategoryName(id: string): string {
  return categories.find((c) => c.id === id)?.name ?? id
}

export function getServicesByCategory(): { category: Category; services: Service[] }[] {
  return categories
    .map((cat) => ({
      category: cat,
      services: services.filter((s) => s.categoryId === cat.id),
    }))
    .filter((g) => g.services.length > 0)
}
