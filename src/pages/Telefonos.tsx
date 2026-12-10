import { Link } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import FilaContacto from '../components/FilaContacto'
import TituloPagina from '../components/TituloPagina'
import { contactos } from '../datos/contactos'

function Telefonos() {
  const urgencias = contactos.filter((contacto) => contacto.grupo === 'emergencias')
  const servicios = contactos.filter((contacto) => contacto.grupo === 'pueblo')

  return (
    <div className="flex flex-col gap-8">
      <Link
        to="/info"
        className="inline-flex items-center gap-1 self-start text-sm font-semibold text-tinta-suave"
      >
        <ChevronLeft size={16} aria-hidden />
        Info
      </Link>

      <TituloPagina titulo="Teléfonos" descripcion="Urgencias y servicios del pueblo." />

      <section>
        <h2 className="border-b-2 border-tinta pb-2 font-display text-xl font-semibold">Urgencias</h2>
        <ul>
          {urgencias.map((contacto) => (
            <FilaContacto key={contacto.id} contacto={contacto} />
          ))}
        </ul>
      </section>

      <section>
        <h2 className="border-b-2 border-tinta pb-2 font-display text-xl font-semibold">
          Servicios del pueblo
        </h2>
        <ul>
          {servicios.map((contacto) => (
            <FilaContacto key={contacto.id} contacto={contacto} />
          ))}
        </ul>
      </section>
    </div>
  )
}

export default Telefonos