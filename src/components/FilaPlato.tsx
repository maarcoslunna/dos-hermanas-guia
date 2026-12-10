import { useState } from 'react'
import type { Plato } from '../datos/gastronomia'
import { creditoDeFoto, rutaFoto } from '../utilidades/fotos'

type Props = {
  plato: Plato
}

function FilaPlato({ plato }: Props) {
  const [estado, setEstado] = useState<'espera' | 'ok' | 'falla'>('espera')
  const credito = creditoDeFoto(plato.nombre)

  return (
    <li className="border-b border-linea py-5">
      <div className="flex items-start gap-4">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-rojo">{plato.etiqueta}</p>
          <h2 className="font-display text-xl font-semibold leading-snug">{plato.nombre}</h2>
          <p className="mt-2 max-w-prose text-tinta-suave">{plato.descripcion}</p>
        </div>
        {estado !== 'falla' && (
          <img
            src={rutaFoto(plato.nombre)}
            alt={plato.nombre}
            onLoad={() => setEstado('ok')}
            onError={() => setEstado('falla')}
            className={estado === 'ok' ? 'h-24 w-24 shrink-0 rounded-2xl object-cover' : 'hidden'}
          />
        )}
      </div>
      {estado === 'ok' && credito && <p className="mt-2 text-xs text-tinta-suave">{credito}</p>}
    </li>
  )
}

export default FilaPlato