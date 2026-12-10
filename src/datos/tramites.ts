export type Via = 'online' | 'cita' | 'sin-cita' | 'oficinas'

export type Tramite = {
  id: number
  via: Via
  nombre: string
  detalle: string
  etiqueta?: string
  enlace?: {
    texto: string
    url: string
  }
}

export const nombresVia: Record<Via, string> = {
  online: 'Online',
  cita: 'Con cita',
  'sin-cita': 'Sin cita',
  oficinas: 'Oficinas',
}

export const tramites: Tramite[] = [
  {
    id: 1,
    via: 'online',
    nombre: 'Certificado de empadronamiento',
    detalle:
      'Se obtiene al momento desde tu carpeta ciudadana en la sede electrónica, sin desplazarte.',
    enlace: { texto: 'Ir a la sede electrónica', url: 'https://sede.doshermanas.es' },
  },
  {
    id: 2,
    via: 'online',
    nombre: 'Pagar recibos y autoliquidaciones',
    detalle:
      'Puedes pagar recibos pendientes y obtener la carta de pago y el justificante. Las autoliquidaciones se generan y se pagan con o sin certificado digital.',
    enlace: { texto: 'Ir a la sede electrónica', url: 'https://sede.doshermanas.es' },
  },
  {
    id: 3,
    via: 'online',
    nombre: 'Presentar una solicitud',
    detalle:
      'Instancias y escritos a través del registro electrónico. Para usarlo necesitas DNI electrónico u otro certificado digital reconocido.',
    enlace: { texto: 'Ir a la sede electrónica', url: 'https://sede.doshermanas.es' },
  },
  {
    id: 4,
    via: 'online',
    nombre: 'Expedientes y notificaciones',
    detalle:
      'Consulta el estado de tus expedientes, tus anotaciones de registro y el buzón de notificaciones electrónicas.',
    enlace: { texto: 'Ir a la sede electrónica', url: 'https://sede.doshermanas.es' },
  },
  {
    id: 5,
    via: 'cita',
    nombre: 'Empadronamiento y trámites del padrón',
    detalle:
      'Requieren cita previa. Pídela en el portal del Ayuntamiento, por teléfono en el 954 919 500 o por correo en cita@doshermanas.es.',
    etiqueta: 'Lunes a viernes, de 9:00 a 14:00',
    enlace: { texto: 'Pedir cita previa', url: 'https://cita.doshermanas.es' },
  },
  {
    id: 6,
    via: 'cita',
    nombre: 'Certificado digital de la FNMT',
    detalle:
      'Acreditación de tu identidad en persona, con cita previa, para obtener el certificado digital de la Fábrica Nacional de Moneda y Timbre.',
    enlace: { texto: 'Pedir cita previa', url: 'https://cita.doshermanas.es' },
  },
  {
    id: 7,
    via: 'sin-cita',
    nombre: 'Atención sin cita previa',
    detalle:
      'Tributos y recaudación, Urbanismo, Educación, Recursos Humanos, Tesorería y Consumo se atienden sin necesidad de cita.',
    etiqueta: 'Lunes a viernes, de 9:00 a 14:00',
  },
  {
    id: 8,
    via: 'oficinas',
    nombre: 'Casa Consistorial',
    detalle:
      'Plaza de la Constitución, 1. Registro de solicitudes y escritos dirigidos a cualquier administración pública. Teléfono 954 919 500 y correo sede@doshermanas.es.',
    etiqueta: 'Lunes a viernes, de 9:00 a 14:00',
  },
  {
    id: 9,
    via: 'oficinas',
    nombre: 'Oficina Municipal de Quinto',
    detalle:
      'Avenida de los Pinos, 7 (Montequinto). Registro de solicitudes y escritos. Teléfono 954 120 100 y correo distritoquinto@doshermanas.es.',
    etiqueta: 'Lunes a viernes, de 9:00 a 14:00',
  },
]