import { MetricCard } from './MetricCard'
import type { IContadoresAcervo } from '../../types/meteorito'

interface IDashboardProps {
  contadores: IContadoresAcervo
}

export function Dashboard({ contadores }: IDashboardProps) {
  return (
    <section aria-labelledby="titulo-dashboard" className="mb-4">
      <h2 id="titulo-dashboard" className="h4 mb-3">
        Dashboard de Operações
      </h2>

      <div className="row g-3">
        <div className="col-12 col-md-6 col-xl-3">
          <MetricCard
            titulo="Catalogados"
            valor={String(contadores.catalogados)}
            destaqueClass="text-catalogado"
          />
        </div>
        <div className="col-12 col-md-6 col-xl-3">
          <MetricCard
            titulo="Em análise"
            valor={String(contadores.emAnalise)}
            destaqueClass="text-analise"
          />
        </div>
        <div className="col-12 col-md-6 col-xl-3">
          <MetricCard
            titulo="Em exposição"
            valor={String(contadores.emExposicao)}
            destaqueClass="text-exposicao"
          />
        </div>
        <div className="col-12 col-md-6 col-xl-3">
          <MetricCard
            titulo="Massa total"
            valor={`${contadores.massaTotalKg.toFixed(2)} kg`}
            destaqueClass="text-primary"
          />
        </div>
      </div>
    </section>
  )
}
