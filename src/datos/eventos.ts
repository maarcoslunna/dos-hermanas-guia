export type Categoria = 'fiestas' | 'cultura' | 'deporte'

export type Evento = {
  id: number
  titulo: string
  fecha: string
  hasta?: string
  aproximada?: string
  lugar: string
  categoria: Categoria
  descripcion: string
}

export const nombresCategoria: Record<Categoria, string> = {
  fiestas: 'Fiestas',
  cultura: 'Cultura',
  deporte: 'Deporte',
}

export function fechaDeHoy() {
  const ahora = new Date()
  const mes = String(ahora.getMonth() + 1).padStart(2, '0')
  const dia = String(ahora.getDate()).padStart(2, '0')
  return `${ahora.getFullYear()}-${mes}-${dia}`
}

export function estaEnCurso(evento: Evento, hoy: string) {
  return evento.hasta !== undefined && evento.fecha <= hoy && hoy <= evento.hasta
}

export function haTerminado(evento: Evento, hoy: string) {
  return (evento.hasta ?? evento.fecha) < hoy
}

export const eventos: Evento[] = [
  {
    id: 1,
    titulo: 'Parques de atracciones navideños',
    fecha: '2026-11-19',
    hasta: '2027-01-06',
    lugar: 'Av. de España con Doctor Leyva Rincón y Av. de Montequinto con Madre Paula Montalt',
    categoria: 'fiestas',
    descripcion: 'Dos recintos de atracciones abiertos durante toda la Navidad.',
  },
  {
    id: 2,
    titulo: 'Exposiciones navideñas en La Almona',
    fecha: '2026-11-26',
    hasta: '2027-01-05',
    lugar: 'Centro Cultural La Almona',
    categoria: 'cultura',
    descripcion:
      'El belén «Un niño, una gruta y toda una historia», de la Asociación de Belenistas Nazarenos Santa Ana (Sala Antonio Milla), y la muestra «Motivos de la Cabalgata de Reyes Magos», de la Asociación Pro-Cabalgata Estrella de la Ilusión (en el hall).',
  },
  {
    id: 3,
    titulo: 'Dulcinea, con Paloma San Basilio (3 y 4 de diciembre)',
    fecha: '2026-12-03',
    lugar: 'Teatro Municipal Juan Rodríguez Romero',
    categoria: 'cultura',
    descripcion: 'Función a las 21:00 horas. Entrada a 10 euros.',
  },
  {
    id: 4,
    titulo: 'Concierto de Navidad del Conservatorio',
    fecha: '2026-12-10',
    lugar: 'Teatro Municipal Juan Rodríguez Romero',
    categoria: 'cultura',
    descripcion:
      'Concierto del Conservatorio de Música Maestro Andrés Segovia que abre la programación navideña del Teatro. Consulta la hora en el programa del Ayuntamiento.',
  },
  {
    id: 5,
    titulo: 'Navidad en Montequinto: Cartero Real, nevada y videomapping',
    fecha: '2026-12-10',
    lugar: 'Centro Cultural Biblioteca Montequinto',
    categoria: 'fiestas',
    descripcion:
      'Del 10 al 12 de diciembre. Cartero Real y nevada el 10 y el 11 (de 17:00 a 19:00, con la nevada a las 18:30), talleres el 12 (de 16:30 a 19:30) y videomapping los tres días, con pases a las 19:30 y a las 20:00.',
  },
  {
    id: 6,
    titulo: 'XL Muestra de Villancicos «Así canta Dos Hermanas a la Navidad»',
    fecha: '2026-12-12',
    lugar: 'Teatro Municipal Juan Rodríguez Romero',
    categoria: 'cultura',
    descripcion: 'El sábado 12 de diciembre a las 19:00 y de nuevo el domingo 13 por la mañana.',
  },
  {
    id: 7,
    titulo: 'Navidad en Fuente del Rey',
    fecha: '2026-12-17',
    lugar: 'Plaza Fernando III',
    categoria: 'fiestas',
    descripcion:
      'Talleres navideños de 17:00 a 20:00, gran nevada a las 19:00 y actuación de música flamenca a las 20:00.',
  },
  {
    id: 8,
    titulo: 'Concierto de Navidad de Isbilya',
    fecha: '2026-12-18',
    lugar: 'Teatro Municipal Juan Rodríguez Romero',
    categoria: 'cultura',
    descripcion:
      '«La Navidad entre sueños y cuerdas», a las 21:00. Entradas a 2 euros, a la venta desde el 9 de diciembre a las 9:00.',
  },
  {
    id: 9,
    titulo: 'Pregón y proclamación de los personajes de la Cabalgata',
    fecha: '2026-12-20',
    lugar: 'Teatro Municipal Juan Rodríguez Romero',
    categoria: 'fiestas',
    descripcion:
      'A las 12:00. Se presenta a los Reyes Magos y al resto de personajes de la Cabalgata 2027. El pregón corre a cargo de Fran Ronquillo.',
  },
  {
    id: 10,
    titulo: 'Navidad en el centro: videomapping y Cartero Real',
    fecha: '2026-12-21',
    hasta: '2026-12-27',
    lugar: 'Plaza de la Constitución',
    categoria: 'fiestas',
    descripcion:
      'Del 21 al 27 de diciembre: talleres, zambombas, nevadas a las 19:00 y visita del Cartero Real (de 16:45 a 19:45). El videomapping en la fachada del Ayuntamiento es los días 21, 22, 23, 26 y 27, con pases a las 20:00 y a las 20:30.',
  },
  {
    id: 11,
    titulo: 'Manuel Lombo: «Cantes de Diciembre»',
    fecha: '2026-12-22',
    lugar: 'Parroquia Nuestra Señora de los Ángeles',
    categoria: 'cultura',
    descripcion:
      'A las 21:00. Se repite el 23 de diciembre a las 21:00 en la Parroquia San Juan Pablo II.',
  },
  {
    id: 12,
    titulo: 'Tarde Buena',
    fecha: '2026-12-24',
    lugar: 'Plaza de la Constitución',
    categoria: 'fiestas',
    descripcion: 'De 16:00 a 20:00, con el DJ Juan Alberto Parra y el grupo «Los Elegidos».',
  },
  {
    id: 13,
    titulo: 'Tarde Vieja',
    fecha: '2026-12-31',
    lugar: 'Plaza de la Constitución',
    categoria: 'fiestas',
    descripcion:
      'De 16:00 a 20:00, con el DJ Juan Alberto Parra y el grupo «8que80». Llega la San Silvestre y, a las 19:30, las pre-uvas.',
  },
  {
    id: 14,
    titulo: 'Cabalgata de Reyes Magos',
    fecha: '2027-01-05',
    lugar: 'Calles de Dos Hermanas (recorrido por confirmar)',
    categoria: 'fiestas',
    descripcion:
      'Desfile de la tarde del 5 de enero, organizado por la Asociación Nazarena Pro-Cabalgata «Estrella de la Ilusión».',
  },
  {
    id: 15,
    titulo: 'Carnaval',
    fecha: '2027-02-01',
    aproximada: 'Febrero, con el Martes de Carnaval el día 9',
    lugar: 'Dos Hermanas',
    categoria: 'fiestas',
    descripcion: 'Los carnavales se celebran en febrero. Programación por confirmar.',
  },
  {
    id: 16,
    titulo: 'Semana Santa (21 al 28 de marzo)',
    fecha: '2027-03-21',
    hasta: '2027-03-28',
    lugar: 'Carrera Oficial, Plaza de la Constitución',
    categoria: 'fiestas',
    descripcion:
      'Una de las grandes fiestas del pueblo, con procesiones de sus hermandades. La Parroquia de Santa María Magdalena tiene un papel central. Los horarios e itinerarios los publican las hermandades.',
  },
  {
    id: 17,
    titulo: 'Feria de Dos Hermanas (29 abr - 2 may)',
    fecha: '2027-04-29',
    hasta: '2027-05-02',
    lugar: 'Recinto Ferial de Vistazul',
    categoria: 'fiestas',
    descripcion:
      'La Feria de Mayo, declarada Fiesta de Interés Turístico en 1998. Arranca el miércoles por la noche con el «Pescaíto» y termina el domingo con fuegos artificiales. Fechas pendientes de confirmación oficial.',
  },
  {
    id: 18,
    titulo: 'Torneo Internacional de Ajedrez Ciudad de Dos Hermanas',
    fecha: '2027-05-01',
    aproximada: 'Mayo o junio',
    lugar: 'Dos Hermanas',
    categoria: 'deporte',
    descripcion: 'Torneo internacional que se celebra cada año. Fecha por confirmar.',
  },
  {
    id: 19,
    titulo: 'Romería de la Virgen de los Ángeles',
    fecha: '2027-05-09',
    lugar: 'Montequinto',
    categoria: 'fiestas',
    descripcion:
      'Se celebra el domingo previo al de Pentecostés. Fecha calculada con el calendario litúrgico.',
  },
  {
    id: 20,
    titulo: 'Romería del Rocío',
    fecha: '2027-05-12',
    lugar: 'Dos Hermanas',
    categoria: 'fiestas',
    descripcion:
      'Se celebra el miércoles previo al de Pentecostés. Fecha calculada con el calendario litúrgico.',
  },
  {
    id: 21,
    titulo: 'Festival Juan Talega',
    fecha: '2027-06-01',
    aproximada: 'Primera quincena de junio',
    lugar: 'Dos Hermanas',
    categoria: 'cultura',
    descripcion: 'Festival flamenco que se celebra cada año a comienzos de junio. Fecha por confirmar.',
  },
  {
    id: 22,
    titulo: 'Santa Ana y Velá de Santa Ana (25 y 26 de julio)',
    fecha: '2027-07-25',
    hasta: '2027-07-26',
    lugar: 'Centro y Plaza del Arenal',
    categoria: 'fiestas',
    descripcion:
      'El 26 de julio, día festivo local, Santa Ana recorre en procesión las calles del centro. Los días 25 y 26 hay velá con actuaciones musicales en la Plaza del Arenal.',
  },
  {
    id: 23,
    titulo: 'Clásica Santa Ana (ciclismo)',
    fecha: '2027-07-26',
    aproximada: 'En torno al 26 de julio',
    lugar: 'Dos Hermanas',
    categoria: 'deporte',
    descripcion: 'Campeonato local de ciclismo que se celebra por las fechas de la Velá. Fecha por confirmar.',
  },
  {
    id: 24,
    titulo: 'Romería de Valme',
    fecha: '2027-10-17',
    lugar: 'De Santa María Magdalena a la Ermita de Valme',
    categoria: 'fiestas',
    descripcion:
      'Fiesta de Interés Turístico Nacional desde 1976. La Virgen de Valme regresa a su ermita el tercer domingo de octubre. Fecha pendiente de confirmación oficial.',
  },
  {
    id: 25,
    titulo: 'Media Maratón Tierra y Olivo',
    fecha: '2027-11-01',
    aproximada: 'Noviembre',
    lugar: 'Dos Hermanas',
    categoria: 'deporte',
    descripcion: 'Carrera de media maratón que se celebra en noviembre. Fecha por confirmar.',
  },
]