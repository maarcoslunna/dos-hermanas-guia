import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import FilaServicio from '../components/FilaServicio'
import SelectorFiltro from '../components/SelectorFiltro'
import TituloPagina from '../components/TituloPagina'
import { nombresVia, tramites, type Via } from '../datos/tramites'

const vias: Via[] = ['online', 'cita', 'sin-cita', 'oficinas']

const opciones: { valor: Via; nombre: string }[] = vias.map((via) => ({
  valor: via,
  nombre: nombresVia[via],
}))

function Tramites() {
  const [via, setVia] = useState<Via>('online')
  const mostrados = tramites.filter((tramite) => tramite.via === via)

  return (
    <div className="flex flex-col gap-6">
      <Link
        to="/info"
        className="inline-flex items-center gap-1 self-start text-sm font-semibold text-tinta-suave"
      >
        <ChevronLeft size={16} aria-hidden />
        Info
      </Link>

      <TituloPagina titulo="Trámites" descripcion="Cómo gestionar tus papeles con el Ayuntamiento." />
      <SelectorFiltro opciones={opciones} seleccionada={via} alCambiar={setVia} />

      <ul className="border-t-2 border-tinta">
        {mostrados.map((tramite) => (
          <FilaServicio key={tramite.id} servicio={tramite} />
        ))}
      </ul>

      <p className="text-sm text-tinta-suave">
        Información revisada en diciembre de 2026 a partir de la web del Ayuntamiento. Los trámites
        y los horarios pueden cambiar: confírmalos en la sede electrónica.
      </p>
    </div>
  )
}

export default Tramites