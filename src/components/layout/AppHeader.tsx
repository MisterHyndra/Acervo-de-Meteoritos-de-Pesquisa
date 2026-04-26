interface IAppHeaderProps {
  totalMeteoritos: number
}

export function AppHeader({ totalMeteoritos }: IAppHeaderProps) {
  return (
    <header className="app-header border-bottom shadow-sm">
      <div className="container py-3">
        <nav className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-2">
          <div>
            {/* Linha removida conforme solicitado */}
            <h1 className="h3 m-0 mt-1">Acervo de Meteoritos de Pesquisa</h1>
          </div>
          <span className="badge rounded-pill text-bg-primary fs-6">
            {totalMeteoritos} amostras registradas
          </span>
        </nav>
      </div>
    </header>
  )
}
