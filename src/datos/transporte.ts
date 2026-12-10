export type Modo = 'tren' | 'metro' | 'autobus'

export type Servicio = {
  id: number
  modo: Modo
  nombre: string
  detalle: string
  etiqueta?: string
  enlace?: {
    texto: string
    url: string
  }
}

export const nombresModo: Record<Modo, string> = {
  tren: 'Tren',
  metro: 'Metro',
  autobus: 'Autobús',
}

export const servicios: Servicio[] = [
  {
    id: 1,
    modo: 'tren',
    nombre: 'Cercanías C1',
    detalle:
      'Une Dos Hermanas con Sevilla (Santa Justa y San Bernardo) en unos 12 a 17 minutos. Para en la Estación de Dos Hermanas y en Cantaelgallo, y sigue hacia Utrera y Lebrija por un lado y hacia La Rinconada y Lora del Río por el otro.',
    enlace: { texto: 'Ver horarios en Renfe', url: 'https://www.renfe.com' },
  },
  {
    id: 2,
    modo: 'tren',
    nombre: 'Cercanías C5',
    detalle:
      'También para en la Estación de Dos Hermanas, en su trayecto entre Benacazón, Sevilla Santa Justa y Dos Hermanas.',
    enlace: { texto: 'Ver horarios en Renfe', url: 'https://www.renfe.com' },
  },
  {
    id: 3,
    modo: 'tren',
    nombre: 'Media Distancia',
    detalle:
      'Algunos trenes de Media Distancia de Renfe en ancho convencional tienen parada en la Estación de Dos Hermanas. Consulta destinos y horarios antes de viajar.',
    enlace: { texto: 'Ver horarios en Renfe', url: 'https://www.renfe.com' },
  },
  {
    id: 4,
    modo: 'metro',
    nombre: 'Línea 1 del Metro de Sevilla',
    detalle:
      'Cuatro estaciones en Montequinto: Condequinto, Montequinto, Europa y Olivar de Quintos, donde termina la línea. Conectan con la Universidad Pablo de Olavide, Nervión y el centro de Sevilla.',
    enlace: { texto: 'Ver horarios en Metro de Sevilla', url: 'https://www.metro-sevilla.es' },
  },
  {
    id: 5,
    modo: 'autobus',
    nombre: 'Autobuses urbanos',
    etiqueta: 'Gratis en 2027',
    detalle:
      'Seis líneas urbanas, entre ellas el Metrobús (la más usada) y la línea 5 hacia Montequinto y la Universidad Pablo de Olavide. La bonificación del 100% se mantiene durante todo 2027 con la tarjeta del Consorcio validada al subir. No incluye el Metro ni los autobuses interurbanos.',
    enlace: { texto: 'Consultar en el Ayuntamiento', url: 'https://www.doshermanas.es' },
  },
  {
    id: 6,
    modo: 'autobus',
    nombre: 'Tarjeta del Consorcio',
    detalle:
      'Hace falta para viajar gratis en los autobuses urbanos y también sirve en el transporte metropolitano. Se compra en estancos y quioscos: fianza de 1,50 € y recarga mínima de 5 €.',
    enlace: { texto: 'Más información en el Consorcio', url: 'https://www.ctas.es' },
  },
  {
    id: 7,
    modo: 'autobus',
    nombre: 'M-131: Sevilla, Dos Hermanas y Alcalá de Guadaíra',
    detalle: 'Línea metropolitana del Consorcio, con servicio directo entre Dos Hermanas y Sevilla.',
    enlace: { texto: 'Ver horarios en el Consorcio', url: 'https://www.ctas.es' },
  },
  {
    id: 8,
    modo: 'autobus',
    nombre: 'M-130: Sevilla y Montequinto',
    detalle: 'Línea metropolitana que conecta Sevilla con Montequinto.',
    enlace: { texto: 'Ver horarios en el Consorcio', url: 'https://www.ctas.es' },
  },
  {
    id: 9,
    modo: 'autobus',
    nombre: 'M-132 y M-133',
    detalle:
      'También dan servicio en Dos Hermanas. El Consorcio publica sus horarios y los avisos de cortes de tráfico.',
    enlace: { texto: 'Ver horarios en el Consorcio', url: 'https://www.ctas.es' },
  },
]