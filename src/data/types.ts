export interface BirdType {
  icon: string
  label: string
}

export interface BirdEnemy {
  emoji: string
  label: string
}

export interface Bird {
  id: string
  num: string
  name: string
  short: string
  sci: string
  rarity: string
  rarityN: 1 | 2 | 3 | 4
  chantN: number
  visN: number
  color: string
  habitat: string
  regime: string
  taille: string
  plumes: string
  statut: string
  warning: boolean
  pays: string
  types: BirdType[]
  ennemis: BirdEnemy[]
}
