import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search } from 'lucide-react'
import TituloPagina from '../components/TituloPagina'
import { buscar } from '../utilidades/buscador'

const sugerencias = ['Feria', 'Autobús', 'Padrón', 'Pádel', 'Pescaíto']

function Buscar() {
  const [consulta, setConsulta] = useState('')
  const resultados = buscar(consulta)
  const hayConsulta = consulta.trim().length > 0

  return (
    <div className="flex flex-col gap-6">
      <TituloPagina titulo="Buscar" descripcion="Eventos, lugares, teléfonos, trámites y más." />

      <label className="relative block">
        <span className="sr-only">Buscar en la app</span>
        <Search
          size={20}
          aria-hidden
          className="absolute left-4 top-1/2 -translate-y-1/2 text-tinta-suave"
        />
        <input
          type="search"
          value={consulta}
          onChange={(evento) => setConsulta(evento.target.value)}
          placeholder="Prueba con «Valme», «pádel» o «padrón»"
          className="w-full rounded-full border border-tinta bg-white py-3 pl-12 pr-4 text-base"
        />
      </label>

      {!hayConsulta && (
        <div className="flex flex-wrap gap-2">
          {sugerencias.map((sugerencia) => (
            <button
              key={sugerencia}
              onClick={() => setConsulta(sugerencia)}
              className="rounded-full border border-linea px-4 py-2 text-sm font-medium text-tinta-suave active:bg-linea/50"
            >
              {sugerencia}
            </button>
          ))}
        </div>
      )}

      {hayConsulta && resultados.length === 0 && (
        <p className="text-tinta-suave">
          No hemos encontrado nada para «{consulta.trim()}». Prueba con otra palabra.
        </p>
      )}

      {resultados.length > 0 && (
        <ul className="border-t-2 border-tinta">
          {resultados.map((resultado) => (
            <li key={resultado.id} className="border-b border-linea">
              <Link to={resultado.ruta} className="block py-4 active:bg-linea/40">
                <p className="text-sm font-semibold text-rojo">{resultado.seccion}</p>
                <h2 className="font-display text-lg font-semibold leading-snug">{resultado.titulo}</h2>
                <p className="mt-1 line-clamp-2 text-tinta-suave">{resultado.detalle}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default Buscar