import { useMemo, useState } from 'react'
import { Dashboard } from './components/dashboard/Dashboard'
import { AppFooter } from './components/layout/AppFooter'
import { AppHeader } from './components/layout/AppHeader'
import { SidebarPainel } from './components/layout/SidebarPainel'
import { MeteoritoList } from './components/meteoritos/MeteoritoList'
import { meteoritosIniciais } from './data/meteoritos'
import { obterProximoStatus } from './utils/fluxoStatus'
import {
  STATUS_METEORITO,
  type IContadoresAcervo,
  type IMeteorito,
} from './types/meteorito'

interface IEstadoAcervo {
  meteoritos: IMeteorito[]
}

function App() {
  const [estadoAcervo, setEstadoAcervo] = useState<IEstadoAcervo>({
    meteoritos: meteoritosIniciais,
  })

  const contadoresAcervo = useMemo<IContadoresAcervo>(() => {
    const totalMeteoritos = estadoAcervo.meteoritos.length
    const catalogados = estadoAcervo.meteoritos.filter(
      (meteorito) => meteorito.status === STATUS_METEORITO.CATALOGADO,
    ).length
    const emAnalise = estadoAcervo.meteoritos.filter(
      (meteorito) => meteorito.status === STATUS_METEORITO.EM_ANALISE,
    ).length
    const emExposicao = estadoAcervo.meteoritos.filter(
      (meteorito) => meteorito.status === STATUS_METEORITO.EM_EXPOSICAO,
    ).length
    const massaTotalKg = estadoAcervo.meteoritos.reduce(
      (acumulador, meteorito) => acumulador + meteorito.massaKg,
      0,
    )

    return {
      totalMeteoritos,
      catalogados,
      emAnalise,
      emExposicao,
      massaTotalKg,
    }
  }, [estadoAcervo.meteoritos])

  const avancarStatusMeteorito = (meteoritoId: number): void => {
    setEstadoAcervo((estadoAtual) => ({
      meteoritos: estadoAtual.meteoritos.map((meteorito) => {
        if (meteorito.id !== meteoritoId) {
          return meteorito
        }

        return {
          ...meteorito,
          status: obterProximoStatus(meteorito.status),
        }
      }),
    }))
  }

  return (
    <div className="app-bg min-vh-100 d-flex flex-column">
      <AppHeader totalMeteoritos={contadoresAcervo.totalMeteoritos} />

      <main className="container py-4 flex-grow-1">
        <section className="row g-4">
          <aside className="col-12 col-lg-3">
            <SidebarPainel contadores={contadoresAcervo} />
          </aside>

          <section className="col-12 col-lg-9">
            <Dashboard contadores={contadoresAcervo} />
            <MeteoritoList
              meteoritos={estadoAcervo.meteoritos}
              onAvancarStatus={avancarStatusMeteorito}
            />
          </section>
        </section>
      </main>

      <AppFooter />
    </div>
  )
}

export default App
