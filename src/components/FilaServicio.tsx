import { ExternalLink } from 'lucide-react'
import Foto from './Foto'

type Props = {
  servicio: {
    nombre: string
    detalle: string
    etiqueta?: string
    enlace?: {
      texto: string
      url: string
    }
  }
  conFoto?: boolean
}

function FilaServicio({ servicio, conFoto = false }: Props) {
  return (
    <li className="border-b border-linea py-5">
      {conFoto && <Foto nombre={servicio.nombre} alt={servicio.nombre} className="mb-4" />}
      {servicio.etiqueta && (
        <p className="text-sm font-semibold text-rojo">{servicio.etiqueta}</p>
      )}
      <h2 className="font-display text-xl font-semibold leading-snug">{servicio.nombre}</h2>
      <p className="mt-2 max-w-prose text-tinta-suave">{servicio.detalle}</p>
      {servicio.enlace && (
        <a
          href={servicio.enlace.url}
          target="_blank"
          rel="noreferrer"
          className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold underline underline-offset-4"
        >
          {servicio.enlace.texto}
          <ExternalLink size={14} aria-hidden />
        </a>
      )}
    </li>
  )
}

export default FilaServicio