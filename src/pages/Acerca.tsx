import { Link } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import TituloPagina from '../components/TituloPagina'

const fuentes = [
  'Ayuntamiento de Dos Hermanas: agenda, trámites y servicios.',
  'Fundación de Municipios Pablo de Olavide (UPO): historia, patrimonio y gastronomía.',
  'Servicio Andaluz de Salud, Área de Gestión Sanitaria Sur de Sevilla: centros de salud.',
  'Renfe, Metro de Sevilla y Consorcio de Transporte Metropolitano: transporte.',
  'Open-Meteo.com: previsión del tiempo.',
  'Wikimedia Commons: fotografías con licencia libre. Cada foto muestra su autor y su licencia.',
]

function Acerca() {
  return (
    <div className="flex flex-col gap-8">
      <Link
        to="/info"
        className="inline-flex items-center gap-1 self-start text-sm font-semibold text-tinta-suave"
      >
        <ChevronLeft size={16} aria-hidden />
        Info
      </Link>

      <TituloPagina titulo="Acerca de" descripcion="Un proyecto personal sobre Dos Hermanas." />

      <section>
        <h2 className="border-b-2 border-tinta pb-2 font-display text-xl font-semibold">
          Un proyecto personal
        </h2>
        <p className="mt-3 max-w-prose text-tinta-suave">
          Esta aplicación es un proyecto personal de aprendizaje y portfolio, sin ánimo de lucro. No
          es una aplicación oficial: no está vinculada al Ayuntamiento de Dos Hermanas ni cuenta con
          su respaldo. El escudo del municipio se usa solo con fines ilustrativos.
        </p>
      </section>

      <section>
        <h2 className="border-b-2 border-tinta pb-2 font-display text-xl font-semibold">Fuentes</h2>
        <ul className="mt-3 flex flex-col gap-2 text-tinta-suave">
          {fuentes.map((fuente) => (
            <li key={fuente}>{fuente}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="border-b-2 border-tinta pb-2 font-display text-xl font-semibold">
          Revisión de los datos
        </h2>
        <p className="mt-3 max-w-prose text-tinta-suave">
          La información se revisó en diciembre de 2026 y puede haber cambiado. Confirma siempre
          horarios, teléfonos y fechas en las fuentes oficiales.
        </p>
      </section>

      <section>
        <h2 className="border-b-2 border-tinta pb-2 font-display text-xl font-semibold">
          Tecnología
        </h2>
        <p className="mt-3 max-w-prose text-tinta-suave">
          React, TypeScript, Vite, Tailwind CSS, Framer Motion, React Router y three.js.
        </p>
      </section>
    </div>
  )
}

export default Acerca