export const STATUS_METEORITO = {
  CATALOGADO: 'catalogado',
  EM_ANALISE: 'em_analise',
  EM_EXPOSICAO: 'em_exposicao',
} as const

export type StatusMeteorito =
  (typeof STATUS_METEORITO)[keyof typeof STATUS_METEORITO]

export const RISCO_OXIDACAO = {
  BAIXO: 'baixo',
  MEDIO: 'medio',
  ALTO: 'alto',
} as const

export type RiscoOxidacao = (typeof RISCO_OXIDACAO)[keyof typeof RISCO_OXIDACAO]

export interface IMeteorito {
  id: number
  nome: string
  localQueda: string
  anoQueda: number
  massaKg: number
  riscoOxidacao: RiscoOxidacao
  status: StatusMeteorito
}

export interface IContadoresAcervo {
  totalMeteoritos: number
  catalogados: number
  emAnalise: number
  emExposicao: number
  massaTotalKg: number
}

export interface IVisualStatusMeteorito {
  rotulo: string
  badgeClass: string
  cardClass: string
  botaoClass: string
  botaoTexto: string
}
