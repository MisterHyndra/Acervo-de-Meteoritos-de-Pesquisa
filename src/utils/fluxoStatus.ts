import {
  STATUS_METEORITO,
  type StatusMeteorito,
  type IVisualStatusMeteorito,
} from '../types/meteorito'

const visualStatusMap: Record<StatusMeteorito, IVisualStatusMeteorito> = {
  [STATUS_METEORITO.CATALOGADO]: {
    rotulo: 'Catalogado',
    badgeClass: 'text-bg-secondary',
    cardClass: 'status-catalogado',
    botaoClass: 'btn-outline-warning',
    botaoTexto: 'Iniciar análise',
  },
  [STATUS_METEORITO.EM_ANALISE]: {
    rotulo: 'Em análise',
    badgeClass: 'text-bg-warning',
    cardClass: 'status-analise',
    botaoClass: 'btn-outline-success',
    botaoTexto: 'Liberar exposição',
  },
  [STATUS_METEORITO.EM_EXPOSICAO]: {
    rotulo: 'Em exposição',
    badgeClass: 'text-bg-success',
    cardClass: 'status-exposicao',
    botaoClass: 'btn-outline-secondary',
    botaoTexto: 'Retornar ao catálogo',
  },
}

export function obterVisualStatus(
  status: StatusMeteorito,
): IVisualStatusMeteorito {
  return visualStatusMap[status]
}

export function obterProximoStatus(status: StatusMeteorito): StatusMeteorito {
  if (status === STATUS_METEORITO.CATALOGADO) {
    return STATUS_METEORITO.EM_ANALISE
  }

  if (status === STATUS_METEORITO.EM_ANALISE) {
    return STATUS_METEORITO.EM_EXPOSICAO
  }

  return STATUS_METEORITO.CATALOGADO
}
