import { describirCodigo, nombreDia, type Tiempo } from '../hooks/useTiempo'

type Props = {
  tiempo: Tiempo | null
  hayError: boolean
}

function Pronostico({ tiempo, hayError }: Props) {
  return (
    <section className="px-6">
      <h2 className="font-display text-2xl font-semibold">Esta semana</h2>

      {hayError && (
        <p className="mt-3 text-tinta-suave">
          No se pudo cargar el tiempo. Vuelve a intentarlo en unos minutos.
        </p>
      )}

      {!hayError && !tiempo && <div className="mt-4 h-28 animate-pulse rounded-2xl bg-linea" />}

      {tiempo && (
        <ul className="mt-4 grid grid-cols-5 divide-x divide-linea border-y border-linea">
          {tiempo.dias.slice(0, 5).map((dia, posicion) => {
            const { Icono } = describirCodigo(tiempo.codigos[posicion])

            return (
              <li key={dia} className="flex flex-col items-center gap-2 py-4">
                <span className="text-sm capitalize text-tinta-suave">{nombreDia(dia)}</span>
                <Icono size={24} strokeWidth={1.5} className="text-rojo" aria-hidden />
                <span className="font-display text-lg font-semibold">
                  {Math.round(tiempo.maximas[posicion])}°
                </span>
                <span className="text-sm text-tinta-suave">
                  {Math.round(tiempo.minimas[posicion])}°
                </span>
              </li>
            )
          })}
        </ul>
      )}

      <a
        href="https://open-meteo.com/"
        target="_blank"
        rel="noreferrer"
        className="mt-3 block text-right text-xs text-tinta-suave"
      >
        Weather data by Open-Meteo.com
      </a>
    </section>
  )
}

export default Pronostico