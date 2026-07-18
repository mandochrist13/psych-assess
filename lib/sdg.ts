// Objectifs de Développement Durable (ODD) de l'ONU — couleurs officielles.
export type Sdg = {
  id: number
  color: string
  title: string
}

export const SDGS: Sdg[] = [
  { id: 1, color: '#E5243B', title: 'Pas de pauvreté' },
  { id: 2, color: '#DDA63A', title: 'Faim « zéro »' },
  { id: 3, color: '#4C9F38', title: 'Bonne santé et bien-être' },
  { id: 4, color: '#C5192D', title: 'Éducation de qualité' },
  { id: 5, color: '#FF3A21', title: 'Égalité entre les sexes' },
  { id: 6, color: '#26BDE2', title: 'Eau propre et assainissement' },
  { id: 7, color: '#FCC30B', title: 'Énergie propre et abordable' },
  { id: 8, color: '#A21942', title: 'Travail décent et croissance' },
  { id: 9, color: '#FD6925', title: 'Industrie et innovation' },
  { id: 10, color: '#DD1367', title: 'Inégalités réduites' },
  { id: 11, color: '#FD9D24', title: 'Villes et communautés durables' },
  { id: 12, color: '#BF8B2E', title: 'Consommation responsable' },
  { id: 13, color: '#3F7E44', title: 'Lutte contre le changement climatique' },
  { id: 14, color: '#0A97D9', title: 'Vie aquatique' },
  { id: 15, color: '#56C02B', title: 'Vie terrestre' },
  { id: 16, color: '#00689D', title: 'Paix, justice et institutions' },
  { id: 17, color: '#19486A', title: 'Partenariats pour les objectifs' },
]

export const sdgById = (id: number) => SDGS.find((s) => s.id === id)!
