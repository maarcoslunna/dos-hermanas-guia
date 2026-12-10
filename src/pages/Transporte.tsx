import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import FilaServicio from '../components/FilaServicio'
import SelectorFiltro from '../components/SelectorFiltro'
import TituloPagina from '../components/TituloPagina'
import { nombresModo, servicios, type Modo } from '../datos/transporte'

const opciones: { valor: Modo; nombre: string }[] = [
  { valor: 'tren', nombre: nombresModo.tren },
  { valor: 'metro', nombre: nombresModo.metro },
  { valor: 'autobus', nombre: nombresModo.autobus },
]

function Transporte() {
  const [modo, setModo] = useState<Modo>('tren')
  const mostrados = servicios.filter((servicio) => servicio.modo === modo)

  return (
    <div className="flex flex-col gap-6">
      <Link
        to="/info"
        className="inline-flex items-center gap-1 self-start text-sm font-semibold text-tinta-suave"
      >
        <ChevronLeft size={16} aria-hidden />
        Info
      </Link>

      <TituloPagina titulo="Transporte" descripcion="Cómo llegar y moverte por Dos Hermanas." />
      <SelectorFiltro opciones={opciones} seleccionada={modo} alCambiar={setModo} />

      <ul className="border-t-2 border-tinta">
        {mostrados.map((servicio) => (
          <FilaServicio key={servicio.id} servicio={servicio} conFoto />
        ))}
      </ul>

      <p className="text-sm text-tinta-suave">
        Información revisada en diciembre de 2026. Los horarios y las tarifas cambian: confírmalos
        siempre en la web del operador.
      </p>
    </div>
  )
}

export default Transporte