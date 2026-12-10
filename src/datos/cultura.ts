import { enlaceMapa } from '../utilidades/mapas'

export type EspacioCultural = {
  id: number
  nombre: string
  etiqueta: string
  detalle: string
  enlace?: {
    texto: string
    url: string
  }
}

export const espaciosCulturales: EspacioCultural[] = [
  {
    id: 1,
    nombre: 'Teatro Municipal «Juan Rodríguez Romero»',
    etiqueta: 'Teatro',
    detalle:
      'Calle Nuestra Señora de Valme. Obra del arquitecto Juan Ruesga, tiene 455 butacas y equipamiento técnico moderno. Acoge teatro, música, cine y actos del Ayuntamiento.',
    enlace: enlaceMapa('Teatro Municipal Juan Rodríguez Romero, Dos Hermanas'),
  },
  {
    id: 2,
    nombre: 'Centro Cultural La Almona',
    etiqueta: 'Centro cultural',
    detalle:
      'Calle La Mina, 3. Acoge exposiciones y actividades del Ayuntamiento, como las muestras de Navidad.',
    enlace: enlaceMapa('Centro Cultural La Almona, Calle La Mina 3, Dos Hermanas'),
  },
  {
    id: 3,
    nombre: 'Auditorio Municipal «Los del Río»',
    etiqueta: 'Auditorio',
    detalle:
      'Espacio municipal para actuaciones y actos, que el Ayuntamiento gestiona junto al Teatro Municipal.',
    enlace: enlaceMapa('Auditorio Municipal Los del Río, Dos Hermanas'),
  },
  {
    id: 4,
    nombre: 'Biblioteca Municipal «Pedro Laín Entralgo»',
    etiqueta: 'Biblioteca',
    detalle:
      'Una de las bibliotecas municipales. La biblioteca de Dos Hermanas es una de las más conocidas de la red andaluza por sus recursos e iniciativas.',
    enlace: enlaceMapa('Biblioteca Municipal Pedro Laín Entralgo, Dos Hermanas'),
  },
  {
    id: 5,
    nombre: 'Biblioteca Municipal «Miguel Delibes»',
    etiqueta: 'Biblioteca',
    detalle:
      'Biblioteca municipal de Montequinto, con sala infantil y actividades de animación a la lectura.',
    enlace: enlaceMapa('Biblioteca Municipal Miguel Delibes, Montequinto, Dos Hermanas'),
  },
]