import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import FilaServicio from '../components/FilaServicio'
import SelectorFiltro from '../components/SelectorFiltro'
import TituloPagina from '../components/TituloPagina'
import { fichasSalud, nombresSeccionSalud, type SeccionSalud } from '../datos/salud'

const secciones: SeccionSalud[] = ['centros', 'hospital', 'farmacias']

const opciones: { valor: SeccionSalud; nombre: string }[] = secciones.map((seccion) => ({
  valor: seccion,
  nombre: nombresSeccionSalud[seccion],
}))

function Salud() {
  const [seccion, setSeccion] = useState<SeccionSalud>('centros')
  const mostradas = fichasSalud.filter((ficha) => ficha.seccion === seccion)

  return (
    <div className="flex flex-col gap-6">
      <Link
        to="/info"
        className="inline-flex items-center gap-1 self-start text-sm font-semibold text-tinta-suave"
      >
        <ChevronLeft size={16} aria-hidden />
        Info
      </Link>

      <TituloPagina titulo="Salud" descripcion="Centros de salud, hospital y farmacias." />
      <SelectorFiltro opciones={opciones} seleccionada={seccion} alCambiar={setSeccion} />

      <ul className="border-t-2 border-tinta">
        {mostradas.map((ficha) => (
          <FilaServicio key={ficha.id} servicio={ficha} />
        ))}
      </ul>

      <p className="text-sm text-tinta-suave">
        Datos de los centros del Área de Gestión Sanitaria Sur de Sevilla (Servicio Andaluz de
        Salud). Para pedir cita, llama a Salud Responde: 955 54 50 60. En una urgencia, llama al 112.
      </p>
    </div>
  )
}

export default Salud