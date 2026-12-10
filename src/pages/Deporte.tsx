import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import FilaServicio from '../components/FilaServicio'
import SelectorFiltro from '../components/SelectorFiltro'
import TituloPagina from '../components/TituloPagina'
import { fichas, nombresSeccion, type Seccion } from '../datos/deporte'

const secciones: Seccion[] = ['instalaciones', 'clubes']

const opciones: { valor: Seccion; nombre: string }[] = secciones.map((seccion) => ({
  valor: seccion,
  nombre: nombresSeccion[seccion],
}))

function Deporte() {
  const [seccion, setSeccion] = useState<Seccion>('instalaciones')
  const mostradas = fichas.filter((ficha) => ficha.seccion === seccion)

  return (
    <div className="flex flex-col gap-6">
      <Link
        to="/visitar"
        className="inline-flex items-center gap-1 self-start text-sm font-semibold text-tinta-suave"
      >
        <ChevronLeft size={16} aria-hidden />
        Visitar
      </Link>

      <TituloPagina titulo="Deporte" descripcion="Dónde entrenar, nadar y practicar deporte." />
      <SelectorFiltro opciones={opciones} seleccionada={seccion} alCambiar={setSeccion} />

      <ul className="border-t-2 border-tinta">
        {mostradas.map((ficha) => (
          <FilaServicio key={ficha.id} servicio={ficha} conFoto />
        ))}
      </ul>

      <p className="text-sm text-tinta-suave">
        Información revisada en diciembre de 2026 a partir de las webs del Ayuntamiento. Confirma
        horarios y teléfonos antes de ir.
      </p>
    </div>
  )
}

export default Deporte