import { Link } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import FilaServicio from '../components/FilaServicio'
import TituloPagina from '../components/TituloPagina'
import { espaciosCulturales } from '../datos/cultura'

function Cultura() {
  return (
    <div className="flex flex-col gap-6">
      <Link
        to="/visitar"
        className="inline-flex items-center gap-1 self-start text-sm font-semibold text-tinta-suave"
      >
        <ChevronLeft size={16} aria-hidden />
        Visitar
      </Link>

      <TituloPagina titulo="Cultura" descripcion="Teatro, exposiciones y bibliotecas." />

      <ul className="border-t-2 border-tinta">
        {espaciosCulturales.map((espacio) => (
          <FilaServicio key={espacio.id} servicio={espacio} conFoto />
        ))}
      </ul>

      <p className="text-sm text-tinta-suave">
        Consulta la programación en la sección Agenda o en la web del Ayuntamiento.
      </p>
    </div>
  )
}

export default Cultura