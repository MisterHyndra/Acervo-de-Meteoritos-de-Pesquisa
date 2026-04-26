interface IMetricCardProps {
  titulo: string
  valor: string
  destaqueClass: string
}

export function MetricCard({ titulo, valor, destaqueClass }: IMetricCardProps) {
  return (
    <article className="card border-0 shadow-sm h-100">
      <div className="card-body">
        <p className="text-secondary mb-2">{titulo}</p>
        <p className={`metric-value mb-0 ${destaqueClass}`}>{valor}</p>
      </div>
    </article>
  )
}
