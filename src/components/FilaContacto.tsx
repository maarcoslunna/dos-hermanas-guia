import { Phone } from 'lucide-react'
import type { Contacto } from '../datos/contactos'

type Props = {
  contacto: Contacto
}

function FilaContacto({ contacto }: Props) {
  const enlace = `tel:${contacto.telefono.replace(/\s/g, '')}`

  return (
    <li className="flex items-center justify-between gap-4 border-b border-linea py-4">
      <div className="min-w-0">
        <h3 className="font-display text-lg font-semibold">{contacto.nombre}</h3>
        <p className="text-sm text-tinta-suave">{contacto.detalle}</p>
        <p className="mt-1 font-medium tabular-nums">{contacto.telefono}</p>
      </div>
      <a
        href={enlace}
        aria-label={`Llamar a ${contacto.nombre}`}
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-rojo text-white transition-transform active:scale-90"
      >
        <Phone size={20} aria-hidden />
      </a>
    </li>
  )
}

export default FilaContacto