export interface PaymentField {
  name: string
  label: string
  type: 'text' | 'number' | 'select' | 'email' | 'tel'
  placeholder: string
  required: boolean
  options?: { label: string; value: string }[]
}

export interface PaymentFlow {
  serviceId: string
  title: string
  description: string
  fields: PaymentField[]
}

export const paymentFlows: PaymentFlow[] = [
  {
    serviceId: 'cie',
    title: 'Facture CIE',
    description: 'Paiement de la facture d\'électricité',
    fields: [
      { name: 'reference', label: 'Numéro de compteur', type: 'text', placeholder: 'Ex: 12345678', required: true },
      { name: 'period', label: 'Période', type: 'select', placeholder: 'Sélectionnez la période', required: true, options: [
        { label: 'Ce mois-ci', value: 'current' },
        { label: 'Mois dernier', value: 'last' },
      ]},
    ],
  },
  {
    serviceId: 'sodeci',
    title: 'Facture SODECI',
    description: 'Paiement de la facture d\'eau',
    fields: [
      { name: 'reference', label: 'Numéro de contrat', type: 'text', placeholder: 'Ex: 87654321', required: true },
      { name: 'amount', label: 'Montant (FCFA)', type: 'number', placeholder: 'Ex: 15000', required: true },
    ],
  },
  {
    serviceId: 'canal-plus',
    title: 'Abonnement Canal+',
    description: 'Renouvellement d\'abonnement Canal+',
    fields: [
      { name: 'reference', label: 'Numéro d\'abonné', type: 'text', placeholder: 'Ex: 1234567', required: true },
      { name: 'bouquet', label: 'Bouquet', type: 'select', placeholder: 'Choisissez votre bouquet', required: true, options: [
        { label: 'Essentiel — 9 000 FCFA/mois', value: 'essentiel' },
        { label: 'Standard — 15 000 FCFA/mois', value: 'standard' },
        { label: 'Premium — 25 000 FCFA/mois', value: 'premium' },
        { label: 'Famille — 35 000 FCFA/mois', value: 'famille' },
      ]},
    ],
  },
  {
    serviceId: 'cnps',
    title: 'Cotisation CNPS',
    description: 'Paiement des cotisations sociales',
    fields: [
      { name: 'reference', label: 'Numéro employeur', type: 'text', placeholder: 'Ex: EMP-2024-001', required: true },
      { name: 'period', label: 'Période de déclaration', type: 'select', placeholder: 'Sélectionnez le mois', required: true, options: [
        { label: 'Janvier 2026', value: '2026-01' },
        { label: 'Février 2026', value: '2026-02' },
        { label: 'Mars 2026', value: '2026-03' },
        { label: 'Avril 2026', value: '2026-04' },
        { label: 'Mai 2026', value: '2026-05' },
        { label: 'Juin 2026', value: '2026-06' },
        { label: 'Juillet 2026', value: '2026-07' },
      ]},
    ],
  },
  {
    serviceId: 'cnam',
    title: 'CNAM',
    description: 'Paiement de l\'assurance maladie',
    fields: [
      { name: 'reference', label: 'Numéro d\'immatriculation', type: 'text', placeholder: 'Ex: 1-234-567', required: true },
      { name: 'amount', label: 'Montant (FCFA)', type: 'number', placeholder: 'Ex: 5000', required: true },
    ],
  },
  {
    serviceId: 'dgi',
    title: 'DGI',
    description: 'Paiement des impôts et taxes',
    fields: [
      { name: 'reference', label: 'Numéro de contribuable', type: 'text', placeholder: 'Ex: CI-123456789', required: true },
      { name: 'amount', label: 'Montant (FCFA)', type: 'number', placeholder: 'Ex: 50000', required: true },
    ],
  },
  {
    serviceId: 'tresor',
    title: 'Trésor Public',
    description: 'Paiement au Trésor Public',
    fields: [
      { name: 'reference', label: 'Référence de paiement', type: 'text', placeholder: 'Ex: TRES-2026-001', required: true },
      { name: 'amount', label: 'Montant (FCFA)', type: 'number', placeholder: 'Ex: 25000', required: true },
    ],
  },
  {
    serviceId: 'mairie-abidjan',
    title: 'Mairie d\'Abidjan',
    description: 'Taxes et services municipaux',
    fields: [
      { name: 'reference', label: 'Référence foncière', type: 'text', placeholder: 'Ex: FON-ABJ-001', required: true },
      { name: 'amount', label: 'Montant (FCFA)', type: 'number', placeholder: 'Ex: 35000', required: true },
    ],
  },
  {
    serviceId: 'district-abidjan',
    title: 'District d\'Abidjan',
    description: 'Services du District Autonome',
    fields: [
      { name: 'reference', label: 'Numéro de référence', type: 'text', placeholder: 'Ex: DIS-2026-001', required: true },
      { name: 'amount', label: 'Montant (FCFA)', type: 'number', placeholder: 'Ex: 20000', required: true },
    ],
  },
  {
    serviceId: 'mairie-cocody',
    title: 'Mairie de Cocody',
    description: 'Taxes et services municipaux de Cocody',
    fields: [
      { name: 'reference', label: 'Référence foncière', type: 'text', placeholder: 'Ex: FON-COC-001', required: true },
      { name: 'amount', label: 'Montant (FCFA)', type: 'number', placeholder: 'Ex: 30000', required: true },
    ],
  },
  {
    serviceId: 'ufhb',
    title: 'Univ. Félix Houphouët',
    description: 'Paiement des frais de scolarité',
    fields: [
      { name: 'reference', label: 'Matricule étudiant', type: 'text', placeholder: 'Ex: 2024-1234', required: true },
      { name: 'fullName', label: 'Nom et prénoms', type: 'text', placeholder: 'Ex: KOFFI Jean', required: true },
      { name: 'amount', label: 'Montant (FCFA)', type: 'number', placeholder: 'Ex: 150000', required: true },
    ],
  },
  {
    serviceId: 'unag',
    title: 'Univ. Nangui Abrogoua',
    description: 'Paiement des frais de scolarité',
    fields: [
      { name: 'reference', label: 'Matricule étudiant', type: 'text', placeholder: 'Ex: 2024-5678', required: true },
      { name: 'fullName', label: 'Nom et prénoms', type: 'text', placeholder: 'Ex: KOUASSI Pierre', required: true },
      { name: 'amount', label: 'Montant (FCFA)', type: 'number', placeholder: 'Ex: 120000', required: true },
    ],
  },
  {
    serviceId: 'lycee-sainte-marie',
    title: 'Lycée Sainte-Marie',
    description: 'Paiement des frais de scolarité',
    fields: [
      { name: 'reference', label: 'Matricule élève', type: 'text', placeholder: 'Ex: LSM-2024-001', required: true },
      { name: 'fullName', label: 'Nom et prénoms', type: 'text', placeholder: 'Ex: N\'GUESSAN Amoin', required: true },
      { name: 'classe', label: 'Classe', type: 'select', placeholder: 'Sélectionnez la classe', required: true, options: [
        { label: '6ème', value: '6e' },
        { label: '5ème', value: '5e' },
        { label: '4ème', value: '4e' },
        { label: '3ème', value: '3e' },
        { label: '2nde', value: '2nde' },
        { label: '1ère', value: '1ere' },
        { label: 'Tle', value: 'tle' },
      ]},
      { name: 'amount', label: 'Montant (FCFA)', type: 'number', placeholder: 'Ex: 75000', required: true },
    ],
  },
  {
    serviceId: 'college-mermoz',
    title: 'Collège Jean-Mermoz',
    description: 'Paiement des frais de scolarité',
    fields: [
      { name: 'reference', label: 'Matricule élève', type: 'text', placeholder: 'Ex: CJM-2024-001', required: true },
      { name: 'fullName', label: 'Nom et prénoms', type: 'text', placeholder: 'Ex: KONAN François', required: true },
      { name: 'classe', label: 'Classe', type: 'select', placeholder: 'Sélectionnez la classe', required: true, options: [
        { label: '6ème', value: '6e' },
        { label: '5ème', value: '5e' },
        { label: '4ème', value: '4e' },
        { label: '3ème', value: '3e' },
      ]},
      { name: 'amount', label: 'Montant (FCFA)', type: 'number', placeholder: 'Ex: 60000', required: true },
    ],
  },
  {
    serviceId: 'nsia',
    title: 'NSIA Assurances',
    description: 'Paiement de la prime d\'assurance',
    fields: [
      { name: 'reference', label: 'Numéro de police', type: 'text', placeholder: 'Ex: NSIA-2024-001', required: true },
      { name: 'amount', label: 'Montant (FCFA)', type: 'number', placeholder: 'Ex: 25000', required: true },
    ],
  },
  {
    serviceId: 'sunu',
    title: 'SUNU Assurances',
    description: 'Paiement de la prime d\'assurance',
    fields: [
      { name: 'reference', label: 'Numéro de police', type: 'text', placeholder: 'Ex: SUNU-2024-001', required: true },
      { name: 'amount', label: 'Montant (FCFA)', type: 'number', placeholder: 'Ex: 30000', required: true },
    ],
  },
  {
    serviceId: 'gras-savoye',
    title: 'Gras Savoye',
    description: 'Paiement de la prime d\'assurance',
    fields: [
      { name: 'reference', label: 'Numéro de police', type: 'text', placeholder: 'Ex: GS-2024-001', required: true },
      { name: 'amount', label: 'Montant (FCFA)', type: 'number', placeholder: 'Ex: 20000', required: true },
    ],
  },
  {
    serviceId: 'sotra',
    title: 'Abonnement SOTRA',
    description: 'Abonnement de transport SOTRA',
    fields: [
      { name: 'type', label: 'Type d\'abonnement', type: 'select', placeholder: 'Choisissez', required: true, options: [
        { label: 'Mensuel — 15 000 FCFA', value: 'mensuel' },
        { label: 'Hebdomadaire — 5 000 FCFA', value: 'hebdo' },
        { label: 'Journalier — 1 000 FCFA', value: 'jour' },
      ]},
    ],
  },
  {
    serviceId: 'abidjan-taxi',
    title: 'Abidjan Taxi',
    description: 'Paiement course taxi',
    fields: [
      { name: 'amount', label: 'Montant (FCFA)', type: 'number', placeholder: 'Ex: 3000', required: true },
    ],
  },
  {
    serviceId: 'internet',
    title: 'Internet et Mobile',
    description: 'Forfaits internet et mobile',
    fields: [
      { name: 'reference', label: 'Numéro de ligne', type: 'tel', placeholder: 'Ex: 01 02 03 04 05', required: true },
      { name: 'forfait', label: 'Forfait', type: 'select', placeholder: 'Choisissez un forfait', required: true, options: [
        { label: 'Pass Internet 1 Go — 1 000 FCFA', value: '1go' },
        { label: 'Pass Internet 5 Go — 3 000 FCFA', value: '5go' },
        { label: 'Pass Internet 10 Go — 5 000 FCFA', value: '10go' },
        { label: 'Pass Internet 20 Go — 8 000 FCFA', value: '20go' },
      ]},
    ],
  },
  {
    serviceId: 'loyer',
    title: 'Paiement de Loyer',
    description: 'Paiement du loyer immobilier',
    fields: [
      { name: 'reference', label: 'Référence du bail', type: 'text', placeholder: 'Ex: BAIL-2024-001', required: true },
      { name: 'amount', label: 'Montant (FCFA)', type: 'number', placeholder: 'Ex: 150000', required: true },
      { name: 'month', label: 'Mois concerné', type: 'select', placeholder: 'Sélectionnez le mois', required: true, options: [
        { label: 'Juillet 2026', value: '2026-07' },
        { label: 'Août 2026', value: '2026-08' },
        { label: 'Septembre 2026', value: '2026-09' },
        { label: 'Octobre 2026', value: '2026-10' },
      ]},
    ],
  },
]

export function getFlow(serviceId: string): PaymentFlow | undefined {
  return paymentFlows.find(f => f.serviceId === serviceId)
}
