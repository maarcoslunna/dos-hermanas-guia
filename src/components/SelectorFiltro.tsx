import { motion } from 'framer-motion'

type Opcion<T extends string> = {
  valor: T
  nombre: string
}

type Props<T extends string> = {
  opciones: Opcion<T>[]
  seleccionada: T
  alCambiar: (valor: T) => void
}

function SelectorFiltro<T extends string>({ opciones, seleccionada, alCambiar }: Props<T>) {
  return (
    <div role="tablist" className="flex gap-1 overflow-x-auto rounded-full bg-linea/60 p-1">
      {opciones.map((opcion) => {
        const activa = opcion.valor === seleccionada

        return (
          <button
            key={opcion.valor}
            role="tab"
            aria-selected={activa}
            onClick={() => alCambiar(opcion.valor)}
            className={`relative shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              activa ? 'text-white' : 'text-tinta-suave'
            }`}
          >
            {activa && (
              <motion.span
                layoutId="filtro"
                className="absolute inset-0 rounded-full bg-tinta"
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
              />
            )}
            <span className="relative z-10">{opcion.nombre}</span>
          </button>
        )
      })}
    </div>
  )
}

export default SelectorFiltro