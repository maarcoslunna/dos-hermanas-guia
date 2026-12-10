import { Link } from 'react-router-dom'
import { eventos, fechaDeHoy } from '../datos/eventos'

function ProximoEvento() {
  const hoy = fechaDeHoy()
  const proximo = eventos
    .filter((evento) => !evento.aproximada && evento.fecha >= hoy)
    .sort((a, b) => a.fecha.localeCompare(b.fecha))[0]

  if (!proximo) return null

  const fecha = new Date(`${proximo.fecha}T12:00:00`)
  const dia = fecha.getDate()
  const mes = fecha.toLocaleDateString('es-ES', { month: 'long' })

  return (
    <section className="px-6">
      <h2 className="font-display text-2xl font-semibold">Lo próximo</h2>
      <Link to="/agenda" className="mt-4 flex items-start gap-5 border-y border-linea py-5">
        <span className="font-display text-7xl font-extrabold leading-none text-rojo">{dia}</span>
        <span className="flex flex-col gap-1 pt-1">
          <span className="text-sm capitalize text-tinta-suave">{mes}</span>
          <span className="font-display text-xl font-semibold leading-snug">{proximo.titulo}</span>
          <span className="text-tinta-suave">{proximo.lugar}</span>
          <span className="mt-2 text-sm font-semibold text-rojo underline underline-offset-4">
            Ver toda la agenda
          </span>
        </span>
      </Link>
    </section>
  )
}

export default ProximoEvento