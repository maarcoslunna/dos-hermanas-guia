import { NavLink, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CalendarDays, Home, Info, MapPin, Newspaper } from 'lucide-react'

const secciones = [
  { ruta: '/', nombre: 'Inicio', icono: Home },
  { ruta: '/agenda', nombre: 'Agenda', icono: CalendarDays },
  { ruta: '/visitar', nombre: 'Visitar', icono: MapPin },
  { ruta: '/info', nombre: 'Info', icono: Info },
  { ruta: '/noticias', nombre: 'Noticias', icono: Newspaper },
]

function BarraInferior() {
  const { pathname } = useLocation()

  return (
    <nav
      aria-label="Secciones"
      className="fixed inset-x-0 bottom-0 z-20 flex justify-center px-4 pb-[max(1rem,env(safe-area-inset-bottom))]"
    >
      <ul className="flex w-full max-w-md justify-between rounded-3xl bg-tinta/90 p-1.5 shadow-2xl backdrop-blur-xl">
        {secciones.map(({ ruta, nombre, icono: Icono }) => {
          const activa = ruta === '/' ? pathname === '/' : pathname.startsWith(ruta)

          return (
            <li key={ruta} className="flex-1">
              <NavLink
                to={ruta}
                className={`relative flex flex-col items-center rounded-2xl py-2 text-[11px] font-medium transition-colors ${
                  activa ? 'text-white' : 'text-white/70'
                }`}
              >
                {activa && (
                  <motion.span
                    layoutId="indicador"
                    className="absolute inset-0 rounded-2xl bg-rojo"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative z-10 flex flex-col items-center gap-0.5">
                  <Icono size={20} aria-hidden />
                  {nombre}
                </span>
              </NavLink>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export default BarraInferior