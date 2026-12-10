import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import FilaPlato from '../components/FilaPlato'
import SelectorFiltro from '../components/SelectorFiltro'
import TituloPagina from '../components/TituloPagina'
import { nombresTipo, platos, type TipoPlato } from '../datos/gastronomia'

type Filtro = TipoPlato | 'todos'

const opciones: { valor: Filtro; nombre: string }[] = [
  { valor: 'todos', nombre: 'Todo' },
  { valor: 'platos', nombre: nombresTipo.platos },
  { valor: 'dulces', nombre: nombresTipo.dulces },
]

function Gastronomia() {
  const [filtro, setFiltro] = useState<Filtro>('todos')
  const mostrados = platos.filter((plato) => filtro === 'todos' || plato.tipo === filtro)

  return (
    <div className="flex flex-col gap-6">
      <Link
        to="/visitar"
        className="inline-flex items-center gap-1 self-start text-sm font-semibold text-tinta-suave"
      >
        <ChevronLeft size={16} aria-hidden />
        Visitar
      </Link>

      <TituloPagina
        titulo="Gastronomía"
        descripcion="Platos sencillos, de temporada y con los sabores de la dieta mediterránea."
      />
      <SelectorFiltro opciones={opciones} seleccionada={filtro} alCambiar={setFiltro} />

      <ul className="border-t-2 border-tinta">
        {mostrados.map((plato) => (
          <FilaPlato key={plato.id} plato={plato} />
        ))}
      </ul>

      <p className="text-sm text-tinta-suave">
        Basado en la información de la Fundación de Municipios Pablo de Olavide (UPO).
      </p>
    </div>
  )
}

export default Gastronomia