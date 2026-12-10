import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CalendarPlus, ChevronDown, MapPin, Share2 } from 'lucide-react'
import { nombresCategoria, type Evento } from '../datos/eventos'
import { compartirEvento, enlaceCalendario } from '../utilidades/calendario'

type Props = {
  evento: Evento
  enCurso: boolean
}

function mesCorto(fecha: Date) {
  return fecha.toLocaleDateString('es-ES', { month: 'short' })
}

function FilaEvento({ evento, enCurso }: Props) {
  const [abierto, setAbierto] = useState(false)
  const [aviso, setAviso] = useState('')
  const inicio = new Date(`${evento.fecha}T12:00:00`)
  const fin = new Date(`${evento.hasta ?? evento.fecha}T12:00:00`)

  async function compartir() {
    const resultado = await compartirEvento(evento)

    if (resultado === 'copiado') {
      setAviso('Enlace copiado')
      setTimeout(() => setAviso(''), 2500)
    }
  }

  return (
    <li className="border-b border-linea">
      <button
        onClick={() => setAbierto(!abierto)}
        aria-expanded={abierto}
        className="flex w-full items-start gap-4 py-5 text-left"
      >
        <span className="flex w-14 shrink-0 flex-col items-center text-center">
          {evento.aproximada ? (
            <>
              <span className="font-display text-3xl font-extrabold capitalize leading-none text-tinta-suave">
                {mesCorto(inicio)}
              </span>
              <span className="mt-1 text-xs text-tinta-suave">Por confirmar</span>
            </>
          ) : enCurso ? (
            <>
              <span className="text-xs text-tinta-suave">Hasta el</span>
              <span className="font-display text-4xl font-extrabold leading-none text-rojo">
                {fin.getDate()}
              </span>
              <span className="mt-1 text-sm capitalize text-tinta-suave">{mesCorto(fin)}</span>
            </>
          ) : (
            <>
              <span className="font-display text-4xl font-extrabold leading-none text-rojo">
                {inicio.getDate()}
              </span>
              <span className="mt-1 text-sm capitalize text-tinta-suave">
                {inicio.toLocaleDateString('es-ES', { weekday: 'short' })}
              </span>
            </>
          )}
        </span>

        <span className="min-w-0 flex-1">
          <span className="block text-sm text-tinta-suave">{nombresCategoria[evento.categoria]}</span>
          <span className="block font-display text-lg font-semibold leading-snug">{evento.titulo}</span>
          {evento.aproximada && (
            <span className="block text-sm text-tinta-suave">{evento.aproximada}</span>
          )}
          <span className="mt-1 flex items-center gap-1 text-sm text-tinta-suave">
            <MapPin size={14} aria-hidden />
            {evento.lugar}
          </span>
        </span>

        <ChevronDown
          size={20}
          aria-hidden
          className={`mt-1 shrink-0 text-tinta-suave transition-transform ${abierto ? 'rotate-180' : ''}`}
        />
      </button>

      <AnimatePresence initial={false}>
        {abierto && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="pb-5 pl-[4.5rem] pr-4">
              <p className="text-tinta-suave">{evento.descripcion}</p>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                {evento.aproximada ? (
                  <p className="text-sm text-tinta-suave">
                    Podrás añadirlo al calendario cuando se confirme la fecha.
                  </p>
                ) : (
                  <a
                    href={enlaceCalendario(evento)}
                    download={`evento-${evento.id}.ics`}
                    className="inline-flex items-center gap-2 rounded-full border border-tinta px-4 py-2 text-sm font-semibold active:bg-tinta active:text-white"
                  >
                    <CalendarPlus size={16} aria-hidden />
                    Añadir al calendario
                  </a>
                )}

                <button
                  onClick={compartir}
                  className="inline-flex items-center gap-2 rounded-full border border-tinta px-4 py-2 text-sm font-semibold active:bg-tinta active:text-white"
                >
                  <Share2 size={16} aria-hidden />
                  Compartir
                </button>

                {aviso && (
                  <span role="status" className="text-sm text-tinta-suave">
                    {aviso}
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  )
}

export default FilaEvento