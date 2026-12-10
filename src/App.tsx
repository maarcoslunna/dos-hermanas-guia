import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Cabecera from './components/Cabecera'
import BarraInferior from './components/BarraInferior'
import Inicio from './pages/Inicio'
import Agenda from './pages/Agenda'
import Visitar from './pages/Visitar'
import Patrimonio from './pages/Patrimonio'
import Historia from './pages/Historia'
import Cultura from './pages/Cultura'
import Gastronomia from './pages/Gastronomia'
import Naturaleza from './pages/Naturaleza'
import Deporte from './pages/Deporte'
import Info from './pages/Info'
import Salud from './pages/Salud'
import Transporte from './pages/Transporte'
import Tramites from './pages/Tramites'
import Telefonos from './pages/Telefonos'
import Noticias from './pages/Noticias'
import Buscar from './pages/Buscar'
import Acerca from './pages/Acerca'
import NoEncontrada from './pages/NoEncontrada'

function App() {
  const { pathname } = useLocation()
  const enInicio = pathname === '/'

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="min-h-screen bg-cal text-tinta">
      {!enInicio && <Cabecera />}
      <main className={`mx-auto max-w-2xl pb-32 ${enInicio ? '' : 'px-5 pt-8'}`}>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/agenda" element={<Agenda />} />
          <Route path="/visitar" element={<Visitar />} />
          <Route path="/visitar/patrimonio" element={<Patrimonio />} />
          <Route path="/visitar/historia" element={<Historia />} />
          <Route path="/visitar/cultura" element={<Cultura />} />
          <Route path="/visitar/gastronomia" element={<Gastronomia />} />
          <Route path="/visitar/naturaleza" element={<Naturaleza />} />
          <Route path="/visitar/deporte" element={<Deporte />} />
          <Route path="/info" element={<Info />} />
          <Route path="/info/salud" element={<Salud />} />
          <Route path="/info/transporte" element={<Transporte />} />
          <Route path="/info/tramites" element={<Tramites />} />
          <Route path="/info/telefonos" element={<Telefonos />} />
          <Route path="/noticias" element={<Noticias />} />
          <Route path="/buscar" element={<Buscar />} />
          <Route path="/acerca" element={<Acerca />} />
          <Route path="*" element={<NoEncontrada />} />
        </Routes>
      </main>
      <BarraInferior />
    </div>
  )
}

export default App