import { useState } from 'react'
import { creditoDeFoto, rutaFoto } from '../utilidades/fotos'

type Props = {
  nombre: string
  alt: string
  className?: string
}

function Foto({ nombre, alt, className = '' }: Props) {
  const [falla, setFalla] = useState(false)
  const credito = creditoDeFoto(nombre)

  if (falla) return null

  return (
    <figure className={className}>
      <img
        src={rutaFoto(nombre)}
        alt={alt}
        loading="lazy"
        decoding="async"
        onError={() => setFalla(true)}
        className="aspect-[4/3] w-full rounded-2xl object-cover"
      />
      {credito && <figcaption className="mt-1 text-xs text-tinta-suave">{credito}</figcaption>}
    </figure>
  )
}

export default Foto