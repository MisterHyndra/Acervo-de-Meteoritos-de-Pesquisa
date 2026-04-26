import type { IContadoresAcervo } from '../../types/meteorito'

interface ISidebarPainelProps {
  contadores: IContadoresAcervo
}

export function SidebarPainel({ contadores }: ISidebarPainelProps) {
  return (
    <div className="card border-0 shadow-sm h-100">
      <div className="card-body d-flex flex-column gap-3">
        <section>
          <h2 className="h5 mb-2">Resumo Técnico</h2>
          <p className="mb-0 text-secondary small">
            Monitoramento de amostras meteóricas para curadoria de museu e
            pesquisa acadêmica.
          </p>
        </section>

        <section>
          <h3 className="h6 mb-2">Indicadores Rápidos</h3>
          <ul className="list-group list-group-flush">
            <li className="list-group-item d-flex justify-content-between px-0">
              <span className="text-secondary">Total de peças</span>
              <strong>{contadores.totalMeteoritos}</strong>
            </li>
            <li className="list-group-item d-flex justify-content-between px-0">
              <span className="text-secondary">Massa total</span>
              <strong>{contadores.massaTotalKg.toFixed(2)} kg</strong>
            </li>
            <li className="list-group-item d-flex justify-content-between px-0">
              <span className="text-secondary">Em exposição</span>
              <strong>{contadores.emExposicao}</strong>
            </li>
          </ul>
        </section>

        <section className="small text-secondary">
          <h3 className="h6 mb-2">Fluxo da Curadoria</h3>
          <p className="mb-1">Catalogado</p>
          <p className="mb-1">Em análise laboratorial</p>
          <p className="mb-0">Exposição pública</p>
        </section>
      </div>
    </div>
  )
}
