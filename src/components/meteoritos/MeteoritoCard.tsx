import {
  RISCO_OXIDACAO,
  type IMeteorito,
  type RiscoOxidacao,
} from '../../types/meteorito'
import { obterVisualStatus } from '../../utils/fluxoStatus'

interface IMeteoritoCardProps {
  meteorito: IMeteorito
  onAvancarStatus: (meteoritoId: number) => void
}

const riscoClassMap: Record<RiscoOxidacao, string> = {
  [RISCO_OXIDACAO.BAIXO]: 'text-bg-success',
  [RISCO_OXIDACAO.MEDIO]: 'text-bg-warning',
  [RISCO_OXIDACAO.ALTO]: 'text-bg-danger',
}

export function MeteoritoCard({
  meteorito,
  onAvancarStatus,
}: IMeteoritoCardProps) {
  const visualStatus = obterVisualStatus(meteorito.status)

  return (
    <article className={`card border-0 shadow-sm h-100 ${visualStatus.cardClass}`}>
      <div className="card-body d-flex flex-column gap-3">
        <div className="d-flex justify-content-between align-items-start gap-2">
          <h3 className="h5 mb-0">{meteorito.nome}</h3>
          <span className={`badge ${visualStatus.badgeClass}`}>
            {visualStatus.rotulo}
          </span>
        </div>

        <ul className="list-unstyled small text-secondary mb-0">
          <li>
            <strong>Local:</strong> {meteorito.localQueda}
          </li>
          <li>
            <strong>Ano:</strong> {meteorito.anoQueda}
          </li>
          <li>
            <strong>Massa:</strong> {meteorito.massaKg.toFixed(2)} kg
          </li>
        </ul>

        <div className="d-flex justify-content-between align-items-center mt-auto gap-2">
          <span className={`badge ${riscoClassMap[meteorito.riscoOxidacao]}`}>
            Risco {meteorito.riscoOxidacao}
          </span>
          <button
            type="button"
            className={`btn btn-sm ${visualStatus.botaoClass}`}
            onClick={() => onAvancarStatus(meteorito.id)}
          >
            {visualStatus.botaoTexto}
          </button>
        </div>
      </div>
    </article>
  )
}
