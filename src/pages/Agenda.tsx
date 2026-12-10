import { useState } from 'react'
import FilaEvento from '../components/FilaEvento'
import SelectorFiltro from '../components/SelectorFiltro'
import TituloPagina from '../components/TituloPagina'
import {
  estaEnCurso,
  eventos,
  fechaDeHoy,
  haTerminado,
  nombresCategoria,
  type Categoria,
  type Evento,
} from '../datos/eventos'

type Filtro = Categoria | 'todos'

type Grupo = {
  titulo: string
  eventos: Evento[]
}

const opciones: { valor: Filtro; nombre: string }[] = [
  { valor: 'todos', nombre: 'Todos' },
  { valor: 'fiestas', nombre: nombresCategoria.fiestas },
  { valor: 'cultura', nombre: nombresCategoria.cultura },
  { valor: 'deporte', nombre: nombresCategoria.deporte },
]

function nombreMes(fecha: string) {
  const texto = new Date(`${fecha}T12:00:00`).toLocaleDateString('es-ES', {
    month: 'long',
    year: 'numeric',
  })
  return texto.charAt(0).toUpperCase() + texto.slice(1)
}

function comparar(a: Evento, b: Evento) {
  const mesA = a.fecha.slice(0, 7)
  const mesB = b.fecha.slice(0, 7)

  if (mesA !== mesB) return mesA.localeCompare(mesB)
  if (Boolean(a.aproximada) !== Boolean(b.aproximada)) return a.aproximada ? 1 : -1
  return a.fecha.localeCompare(b.fecha)
}

function agrupar(lista: Evento[], hoy: string) {
  const grupos: Grupo[] = []
  const enCurso = lista.filter((evento) => estaEnCurso(evento, hoy))
  const proximos = lista.filter((evento) => !estaEnCurso(evento, hoy))

  if (enCurso.length > 0) {
    grupos.push({ titulo: 'En curso', eventos: enCurso })
  }

  for (const evento of proximos) {
    const titulo = nombreMes(evento.fecha)
    const ultimo = grupos[grupos.length - 1]

    if (ultimo && ultimo.titulo === titulo) {
      ultimo.eventos.push(evento)
    } else {
      grupos.push({ titulo, eventos: [evento] })
    }
  }

  return grupos
}

function Agenda() {
  const [filtro, setFiltro] = useState<Filtro>('todos')
  const hoy = fechaDeHoy()

  const mostrados = eventos
    .filter((evento) => !haTerminado(evento, hoy))
    .filter((evento) => filtro === 'todos' || evento.categoria === filtro)
    .sort(comparar)

  const grupos = agrupar(mostrados, hoy)

  return (
    <div className="flex flex-col gap-6">
      <TituloPagina titulo="Agenda" descripcion="Fiestas y citas del año en Dos Hermanas." />
      <SelectorFiltro opciones={opciones} seleccionada={filtro} alCambiar={setFiltro} />

      {grupos.length === 0 ? (
        <p className="text-tinta-suave">No hay citas en esta categoría por ahora. Prueba con otra.</p>
      ) : (
        grupos.map((grupo) => (
          <section key={grupo.titulo}>
            <h2 className="border-b-2 border-tinta pb-2 font-display text-xl font-semibold">
              {grupo.titulo}
            </h2>
            <ul>
              {grupo.eventos.map((evento) => (
                <FilaEvento key={evento.id} evento={evento} enCurso={estaEnCurso(evento, hoy)} />
              ))}
            </ul>
          </section>
        ))
      )}

      <p className="text-sm text-tinta-suave">
        Fuentes: Ayuntamiento de Dos Hermanas y Fundación de Municipios Pablo de Olavide. Las
        citas marcadas como «Por confirmar» pueden cambiar de fecha.
      </p>
    </div>
  )
}

export default Agenda