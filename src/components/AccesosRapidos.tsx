import { Link } from 'react-router-dom'
import { Bus, FileText, Phone, Pill } from 'lucide-react'

const clase =
  'flex shrink-0 items-center gap-2 rounded-full border border-tinta px-4 py-3 text-sm font-semibold transition-colors active:bg-tinta active:text-white'

const accesos = [
  { ruta: '/info/telefonos', nombre: 'Teléfonos', icono: Phone },
  { ruta: '/info/transporte', nombre: 'Transporte', icono: Bus },
  { ruta: '/info/tramites', nombre: 'Trámites', icono: FileText },
]

function AccesosRapidos() {
  return (
    <nav aria-label="Accesos rápidos">
      <ul className="flex gap-2 overflow-x-auto px-6 pb-1 [scrollbar-width:none]">
        <li>
          <a
            href="tel:112"
            className="flex shrink-0 items-center gap-2 rounded-full bg-rojo px-4 py-3 text-sm font-semibold text-white active:opacity-90"
          >
            <Phone size={16} aria-hidden />
            Llamar al 112
          </a>
        </li>
        {accesos.map(({ ruta, nombre, icono: Icono }) => (
          <li key={ruta}>
            <Link to={ruta} className={clase}>
              <Icono size={16} aria-hidden />
              {nombre}
            </Link>
          </li>
        ))}
        <li>
          <a
            href="https://www.farmaceuticosdesevilla.es"
            target="_blank"
            rel="noreferrer"
            className={clase}
          >
            <Pill size={16} aria-hidden />
            Farmacia de guardia
          </a>
        </li>
      </ul>
    </nav>
  )
}

export default AccesosRapidos