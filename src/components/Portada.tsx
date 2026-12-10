import { lazy, Suspense } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Search } from 'lucide-react'
import { describirCodigo, type Tiempo } from '../hooks/useTiempo'

const Escudo3D = lazy(() => import('./Escudo3D'))

const entrada = { duration: 0.9, ease: [0.16, 1, 0.3, 1] as const }

type Props = {
  tiempo: Tiempo | null
}

function Portada({ tiempo }: Props) {
  const hoy = new Date().toLocaleDateString('es-ES', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })
  const actual = tiempo ? describirCodigo(tiempo.codigoActual) : null
  const Icono = actual?.Icono

  return (
    <header className="rounded-b-[2.5rem] bg-rojo px-6 pb-8 pt-[max(1.5rem,env(safe-area-inset-top))] text-white">
      <div className="flex justify-end">
        <Link
          to="/buscar"
          aria-label="Buscar"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 transition-colors active:bg-white/30"
        >
          <Search size={18} aria-hidden />
        </Link>
      </div>

      <motion.div
        className="h-72"
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={entrada}
      >
        <Suspense fallback={null}>
          <Escudo3D />
        </Suspense>
      </motion.div>

      <h1 className="font-display text-6xl font-extrabold leading-[0.95] tracking-tight">
        <span className="block overflow-hidden pb-1">
          <motion.span
            className="block"
            initial={{ y: '110%' }}
            animate={{ y: 0 }}
            transition={{ ...entrada, delay: 0.25 }}
          >
            Dos
          </motion.span>
        </span>
        <span className="block overflow-hidden pb-1">
          <motion.span
            className="block"
            initial={{ y: '110%' }}
            animate={{ y: 0 }}
            transition={{ ...entrada, delay: 0.37 }}
          >
            Hermanas
          </motion.span>
        </span>
      </h1>

      <div className="mt-6 flex items-end justify-between gap-4 border-t border-white/25 pt-4">
        <p className="text-lg first-letter:uppercase">{hoy}</p>
        {actual && Icono && tiempo ? (
          <div className="text-right">
            <p className="font-display text-3xl font-semibold leading-none">
              {Math.round(tiempo.temperaturaActual)}°
            </p>
            <p className="mt-1 flex items-center justify-end gap-1.5 text-sm">
              <Icono size={16} strokeWidth={1.75} aria-hidden />
              {actual.texto}
            </p>
          </div>
        ) : (
          <span className="h-10 w-20 animate-pulse rounded bg-white/20" />
        )}
      </div>
    </header>
  )
}

export default Portada