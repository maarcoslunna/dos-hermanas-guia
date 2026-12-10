import { Link } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import FilaLugar from '../components/FilaLugar'
import TituloPagina from '../components/TituloPagina'
import { espaciosNaturales } from '../datos/naturaleza'

function Naturaleza() {
  return (
    <div className="flex flex-col gap-6">
      <Link
        to="/visitar"
        className="inline-flex items-center gap-1 self-start text-sm font-semibold text-tinta-suave"
      >
        <ChevronLeft size={16} aria-hidden />
        Visitar
      </Link>

      <TituloPagina titulo="Naturaleza" descripcion="Pinares, lagunas y humedales para salir al campo." />

      <ul className="border-t-2 border-tinta">
        {espaciosNaturales.map((espacio) => (
          <FilaLugar key={espacio.id} lugar={espacio} />
        ))}
      </ul>

      <p className="text-sm text-tinta-suave">
        Antes de ir, comprueba el acceso y las condiciones de cada espacio.
      </p>
    </div>
  )
}

export default Naturaleza