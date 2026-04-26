import type { IMeteorito } from '../../types/meteorito'
import { MeteoritoCard } from './MeteoritoCard'

interface IMeteoritoListProps {
  meteoritos: IMeteorito[]
  onAvancarStatus: (meteoritoId: number) => void
}

export function MeteoritoList({
  meteoritos,
  onAvancarStatus,
}: IMeteoritoListProps) {
  return (
    <section aria-labelledby="titulo-meteoritos">
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
        <h2 id="titulo-meteoritos" className="h4 mb-0">
          Lista de Amostras
        </h2>
        <p className="mb-0 text-secondary small">
          Clique no botão do card para avançar o status da peça.
        </p>
      </div>

      <div className="row g-3">
        {meteoritos.map((meteorito) => (
          <div key={meteorito.id} className="col-12 col-md-6">
            <MeteoritoCard
              meteorito={meteorito}
              onAvancarStatus={onAvancarStatus}
            />
          </div>
        ))}
      </div>
    </section>
  )
}
