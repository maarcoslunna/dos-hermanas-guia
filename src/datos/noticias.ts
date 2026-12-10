export type Noticia = {
  id: number
  titulo: string
  resumen: string
  fuente: string
  fecha?: string
  enlace: string
}

export const noticias: Noticia[] = [
  {
    id: 1,
    titulo: 'La Cabalgata de Reyes Magos 2027 ya tiene cartel',
    resumen: 'La obra «Aquella pequeña Estrella», de Diego Gómez Sánchez, rinde homenaje a los voluntarios de la Cabalgata.',
    fuente: 'El Nazareno',
    enlace: 'https://www.periodicoelnazareno.es/cabalgata-de-reyes-magos/',
  },
  {
    id: 2,
    titulo: 'Dos Hermanas ya tiene protagonistas para la Cabalgata de 2027',
    resumen: 'Carolina Robles, Francisco Alba y José Manuel Martín encarnarán a los Reyes Magos.',
    fuente: 'El Pespunte',
    fecha: '2026-09-30',
    enlace: 'https://www.elpespunte.es/articulo/dos-hermanas/dos-hermanas-tiene-protagonistas-cabalgata-reyes-magos-2027/20260930213956154460.html',
  },
  {
    id: 3,
    titulo: 'Más noticias en Entrenúcleos Digital',
    resumen: 'Medio digital con actualidad de Dos Hermanas.',
    fuente: 'Entrenúcleos Digital',
    enlace: 'https://entrenucleosdigital.com',
  },
]