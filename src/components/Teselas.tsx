import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'
import { rutaFoto } from '../utilidades/fotos'

export type Tesela = {
  ruta: string
  titulo: string
  detalle: string
  icono: LucideIcon
  estilo: 'rojo' | 'oscuro' | 'claro'
  ancha?: boolean
  foto?: string
}

type Props = {
  teselas: Tesela[]
}

const estilos = {
  rojo: 'bg-rojo text-white',
  oscuro: 'bg-tinta text-white',
  claro: 'border border-tinta bg-white text-tinta',
}

type PropsTesela = {
  tesela: Tesela
  posicion: number
}

function TarjetaTesela({ tesela, posicion }: PropsTesela) {
  const { ruta, titulo, detalle, icono: Icono, estilo, ancha, foto } = tesela
  const [estado, setEstado] = useState<'espera' | 'ok' | 'falla'>('espera')
  const conFoto = estado === 'ok'

  return (
    <motion.li
      className={ancha ? 'col-span-2' : ''}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: posicion * 0.06, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link
        to={ruta}
        className={`relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-3xl p-5 transition-transform active:scale-[0.98] ${
          conFoto ? 'bg-tinta text-white' : estilos[estilo]
        } ${ancha ? 'min-h-32' : 'min-h-44'}`}
      >
        {foto && estado !== 'falla' && (
          <img
            src={rutaFoto(foto)}
            alt=""
            loading="lazy"
            onLoad={() => setEstado('ok')}
            onError={() => setEstado('falla')}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
              conFoto ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}
        {conFoto && (
          <span
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-tinta/85 via-tinta/25 to-tinta/10"
          />
        )}
        <Icono size={28} strokeWidth={1.5} aria-hidden className="relative" />
        <span className="relative">
          <span className="block font-display text-xl font-semibold leading-tight">{titulo}</span>
          <span
            className={`mt-1 block text-sm ${
              estilo === 'claro' && !conFoto ? 'text-tinta-suave' : 'text-white'
            }`}
          >
            {detalle}
          </span>
        </span>
      </Link>
    </motion.li>
  )
}

function Teselas({ teselas }: Props) {
  return (
    <ul className="grid grid-cols-2 gap-3">
      {teselas.map((tesela, posicion) => (
        <TarjetaTesela key={tesela.ruta} tesela={tesela} posicion={posicion} />
      ))}
    </ul>
  )
}

export default Teselas