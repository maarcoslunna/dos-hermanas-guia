import { Navigation } from 'lucide-react'
import type { Lugar } from '../datos/lugares'
import Foto from './Foto'

type Props = {
  lugar: Lugar
}

function FilaLugar({ lugar }: Props) {
  const consulta = encodeURIComponent(`${lugar.nombre} Dos Hermanas`)
  const enlaceMapa = `https://www.google.com/maps/search/?api=1&query=${consulta}`

  return (
    <li className="border-b border-linea py-6">
      <Foto nombre={lugar.nombre} alt={lugar.nombre} className="mb-4" />
      <p className="text-sm text-tinta-suave">{lugar.tipo}</p>
      <h2 className="font-display text-2xl font-semibold leading-tight">{lugar.nombre}</h2>
      <p className="mt-2 max-w-prose text-tinta-suave">{lugar.descripcion}</p>
      <a
        href={enlaceMapa}
        target="_blank"
        rel="noreferrer"
        className="mt-4 inline-flex items-center gap-2 rounded-full border border-tinta px-4 py-2 text-sm font-semibold transition-colors active:bg-tinta active:text-white"
      >
        <Navigation size={16} aria-hidden />
        Cómo llegar
      </a>
    </li>
  )
}

export default FilaLugar