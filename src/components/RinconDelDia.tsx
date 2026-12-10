import { useState } from 'react'
import { Link } from 'react-router-dom'
import { lugares } from '../datos/lugares'
import { espaciosNaturales } from '../datos/naturaleza'
import { creditoDeFoto, rutaFoto } from '../utilidades/fotos'

const candidatos = [
  ...lugares.map((lugar) => ({ ...lugar, ruta: '/visitar/patrimonio' })),
  ...espaciosNaturales.map((espacio) => ({ ...espacio, ruta: '/visitar/naturaleza' })),
]

function diaDelAnio() {
  const ahora = new Date()
  const inicio = new Date(ahora.getFullYear(), 0, 0)
  return Math.floor((ahora.getTime() - inicio.getTime()) / 86400000)
}

function RinconDelDia() {
  const rincon = candidatos[diaDelAnio() % candidatos.length]
  const credito = creditoDeFoto(rincon.nombre)
  const [estado, setEstado] = useState<'espera' | 'ok' | 'falla'>('espera')

  return (
    <section className="px-6">
      <h2 className="font-display text-2xl font-semibold">Un rincón para hoy</h2>
      <Link
        to={rincon.ruta}
        className="relative mt-4 flex min-h-64 flex-col justify-end overflow-hidden rounded-3xl bg-granate p-6 text-white active:opacity-95"
      >
        {estado !== 'falla' && (
          <img
            src={rutaFoto(rincon.nombre)}
            alt=""
            onLoad={() => setEstado('ok')}
            onError={() => setEstado('falla')}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
              estado === 'ok' ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}
        {estado === 'ok' && (
          <span
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-tinta/85 via-tinta/20 to-transparent"
          />
        )}
        <span className="relative text-sm font-semibold">{rincon.tipo}</span>
        <span className="relative font-display text-3xl font-extrabold leading-tight">
          {rincon.nombre}
        </span>
        <span className="relative mt-2 line-clamp-2">{rincon.descripcion}</span>
        {estado === 'ok' && credito && (
          <span className="relative mt-3 text-xs">{credito}</span>
        )}
      </Link>
    </section>
  )
}

export default RinconDelDia