export type Seccion = 'instalaciones' | 'clubes'

export type FichaDeporte = {
  id: number
  seccion: Seccion
  nombre: string
  detalle: string
  etiqueta?: string
  enlace?: {
    texto: string
    url: string
  }
}

export const nombresSeccion: Record<Seccion, string> = {
  instalaciones: 'Instalaciones',
  clubes: 'Clubes y escuelas',
}

function enlaceMapa(consulta: string) {
  return {
    texto: 'Cómo llegar',
    url: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${consulta} Dos Hermanas`)}`,
  }
}

export const fichas: FichaDeporte[] = [
  {
    id: 1,
    seccion: 'instalaciones',
    nombre: 'Palacio de los Deportes',
    etiqueta: 'Oficinas de la Delegación: lunes a viernes, de 9:00 a 14:00',
    detalle:
      'En el Velódromo Municipal (calle Serrana, s/n). Pabellón cubierto, pistas exteriores de pádel, tenis y polideportivas, y Centro Municipal de Medicina Deportiva. Aquí están las oficinas de la Delegación de Deportes.',
    enlace: enlaceMapa('Palacio de los Deportes'),
  },
  {
    id: 2,
    seccion: 'instalaciones',
    nombre: 'Complejo Deportivo Municipal Ramón y Cajal',
    etiqueta: 'Lunes a viernes, de 8:00 a 14:30 y de 15:00 a 23:00',
    detalle:
      'Calle Tirso de Molina, s/n. Piscina cubierta, piscina de verano al aire libre y pistas deportivas.',
    enlace: enlaceMapa('Complejo Deportivo Ramón y Cajal'),
  },
  {
    id: 3,
    seccion: 'instalaciones',
    nombre: 'Estadio Municipal Manuel Utrilla',
    etiqueta: 'Lunes a viernes, de 8:00 a 14:30 y de 16:00 a 22:30',
    detalle:
      'Estadio del Complejo Deportivo Los Montecillos (calle Meñana, s/n), con pista de atletismo.',
    enlace: enlaceMapa('Estadio Municipal Manuel Utrilla'),
  },
  {
    id: 4,
    seccion: 'instalaciones',
    nombre: 'Centro Municipal Acuático y Deportivo «Manolo López Cohen»',
    detalle:
      'Calle Arona, s/n, frente al Centro Municipal de Montequinto. Piscina cubierta y sede del Club Waterpolo Dos Hermanas. Teléfono: 955 69 01 94.',
    enlace: enlaceMapa('Centro Municipal Acuático y Deportivo Manolo López Cohen'),
  },
  {
    id: 5,
    seccion: 'instalaciones',
    nombre: 'Complejo Deportivo Municipal de Montequinto',
    detalle: 'Calle Taormina, s/n. Complejo deportivo municipal de Montequinto.',
    enlace: enlaceMapa('Complejo Deportivo Municipal de Montequinto'),
  },
  {
    id: 6,
    seccion: 'instalaciones',
    nombre: 'Piscina Municipal de Fuente del Rey',
    detalle: 'Piscina municipal de la barriada de Fuente del Rey, con cursos de natación.',
    enlace: enlaceMapa('Piscina Municipal de Fuente del Rey'),
  },
  {
    id: 7,
    seccion: 'instalaciones',
    nombre: 'Gran Hipódromo de Andalucía «Javier Piñar Hafner»',
    etiqueta: 'Temporada de carreras de noviembre a febrero',
    detalle: 'Hipódromo con carreras de caballos durante los meses de otoño e invierno.',
    enlace: enlaceMapa('Gran Hipódromo de Andalucía'),
  },
  {
    id: 8,
    seccion: 'clubes',
    nombre: 'Club Waterpolo Dos Hermanas',
    detalle:
      'Club fundado en 1993. Su equipo femenino juega en la División de Honor desde 2009 y tiene su sede en la piscina del Centro Municipal Acuático y Deportivo de Montequinto.',
  },
  {
    id: 9,
    seccion: 'clubes',
    nombre: 'Escuelas deportivas municipales',
    detalle:
      'El Ayuntamiento ofrece escuelas deportivas, como natación y waterpolo, tenis para adultos y actividades para mayores de 60 años. Consulta la oferta del curso actual en la Delegación de Deportes.',
  },
]