export type Grupo = 'emergencias' | 'pueblo'

export type Contacto = {
  id: number
  nombre: string
  telefono: string
  detalle: string
  grupo: Grupo
}

export const contactos: Contacto[] = [
  { id: 1, nombre: 'Emergencias', telefono: '112', detalle: 'Atención de urgencias las 24 horas', grupo: 'emergencias' },
  { id: 2, nombre: 'Emergencias sanitarias', telefono: '061', detalle: 'Urgencias médicas en Andalucía', grupo: 'emergencias' },
  { id: 3, nombre: 'Policía Nacional', telefono: '091', detalle: 'Urgencias policiales', grupo: 'emergencias' },
  { id: 4, nombre: 'Guardia Civil', telefono: '062', detalle: 'Urgencias de la Guardia Civil', grupo: 'emergencias' },
  { id: 5, nombre: 'Ayuntamiento', telefono: '954 91 95 00', detalle: 'Plaza de la Constitución, 1', grupo: 'pueblo' },
  { id: 6, nombre: 'Policía Local', telefono: '954 72 12 33', detalle: 'Jefatura en la calle Luis Ortega Bru, 2. También el 092', grupo: 'pueblo' },
  { id: 7, nombre: 'Salud Responde', telefono: '955 54 50 60', detalle: 'Citas y consultas del Servicio Andaluz de Salud', grupo: 'pueblo' },
]