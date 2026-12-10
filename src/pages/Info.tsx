import { Link } from 'react-router-dom'
import { Bus, FileText, HeartPulse, Phone } from 'lucide-react'
import Teselas, { type Tesela } from '../components/Teselas'
import TituloPagina from '../components/TituloPagina'
import { contactos } from '../datos/contactos'

const teselas: Tesela[] = [
  {
    ruta: '/info/salud',
    titulo: 'Salud',
    detalle: 'Centros, hospital y farmacias',
    icono: HeartPulse,
    estilo: 'claro',
  },
  {
    ruta: '/info/transporte',
    titulo: 'Transporte',
    detalle: 'Tren, metro y autobús',
    icono: Bus,
    estilo: 'oscuro',
    foto: 'tesela transporte',
  },
  {
    ruta: '/info/tramites',
    titulo: 'Trámites',
    detalle: 'Cita, sede y oficinas',
    icono: FileText,
    estilo: 'claro',
    foto: 'tesela tramites',
  },
  {
    ruta: '/info/telefonos',
    titulo: 'Teléfonos',
    detalle: 'Urgencias y servicios',
    icono: Phone,
    estilo: 'claro',
  },
]

function Info() {
  const urgencia = contactos.find((contacto) => contacto.telefono === '112')

  return (
    <div className="flex flex-col gap-6">
      <TituloPagina titulo="Info" descripcion="Servicios y gestiones del día a día." />

      {urgencia && (
        <a
          href="tel:112"
          className="flex items-center justify-between rounded-3xl bg-rojo p-6 text-white active:opacity-90"
        >
          <span>
            <span className="block font-display text-6xl font-extrabold leading-none">112</span>
            <span className="mt-2 block">{urgencia.detalle}</span>
          </span>
          <Phone size={32} aria-hidden />
        </a>
      )}

      <Teselas teselas={teselas} />

      <p className="text-sm text-tinta-suave">
        Fotografías de Wikimedia Commons, recortadas y redimensionadas: Cárdenas (CC BY-SA 3.0) y
        Zarateman (CC0).
      </p>

      <Link to="/acerca" className="text-sm font-semibold underline underline-offset-4">
        Acerca de este proyecto
      </Link>
    </div>
  )
}

export default Info