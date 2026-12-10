import { ExternalLink } from 'lucide-react'
import type { Noticia } from '../datos/noticias'

type Props = {
  noticia: Noticia
  destacada: boolean
}

function FilaNoticia({ noticia, destacada }: Props) {
  const fecha = noticia.fecha
    ? new Date(`${noticia.fecha}T12:00:00`).toLocaleDateString('es-ES', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : null

  return (
    <li className="border-b border-linea">
      <a
        href={noticia.enlace}
        target="_blank"
        rel="noreferrer"
        className="block py-5 active:bg-linea/40"
      >
        <p className="text-sm text-tinta-suave">
          <span className="font-semibold text-rojo">{noticia.fuente}</span>
          {fecha && <span className="ml-3">{fecha}</span>}
        </p>
        <h2
          className={`mt-1 font-display font-semibold leading-snug ${
            destacada ? 'text-2xl' : 'text-xl'
          }`}
        >
          {noticia.titulo}
        </h2>
        <p className="mt-2 text-tinta-suave">{noticia.resumen}</p>
        <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold">
          Leer en {noticia.fuente}
          <ExternalLink size={14} aria-hidden />
        </span>
      </a>
    </li>
  )
}

export default FilaNoticia