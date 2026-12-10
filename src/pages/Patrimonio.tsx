import { Link } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import FilaLugar from '../components/FilaLugar'
import TituloPagina from '../components/TituloPagina'
import { lugares } from '../datos/lugares'

function Patrimonio() {
  return (
    <div className="flex flex-col gap-6">
      <Link
        to="/visitar"
        className="inline-flex items-center gap-1 self-start text-sm font-semibold text-tinta-suave"
      >
        <ChevronLeft size={16} aria-hidden />
        Visitar
      </Link>

      <TituloPagina titulo="Patrimonio" descripcion="Iglesias, palacios y ruinas con siglos de historia." />

      <ul className="border-t-2 border-tinta">
        {lugares.map((lugar) => (
          <FilaLugar key={lugar.id} lugar={lugar} />
        ))}
      </ul>
    </div>
  )
}

export default Patrimonio