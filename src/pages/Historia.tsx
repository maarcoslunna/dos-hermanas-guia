import { Link } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import FilaServicio from '../components/FilaServicio'
import TituloPagina from '../components/TituloPagina'
import { hitos } from '../datos/historia'

function Historia() {
  return (
    <div className="flex flex-col gap-6">
      <Link
        to="/visitar"
        className="inline-flex items-center gap-1 self-start text-sm font-semibold text-tinta-suave"
      >
        <ChevronLeft size={16} aria-hidden />
        Visitar
      </Link>

      <TituloPagina titulo="Historia" descripcion="De la antigua Orippo a la ciudad de hoy." />

      <ul className="border-t-2 border-tinta">
        {hitos.map((hito) => (
          <FilaServicio key={hito.id} servicio={hito} />
        ))}
      </ul>

      <p className="text-sm text-tinta-suave">
        Basado en la información de la Fundación de Municipios Pablo de Olavide (UPO).
      </p>
    </div>
  )
}

export default Historia