import type { Evento } from '../datos/eventos'

function sinGuiones(fecha: string) {
  return fecha.replace(/-/g, '')
}

function diaSiguiente(fecha: string) {
  const dia = new Date(`${fecha}T12:00:00`)
  dia.setDate(dia.getDate() + 1)
  const mes = String(dia.getMonth() + 1).padStart(2, '0')
  const numero = String(dia.getDate()).padStart(2, '0')
  return `${dia.getFullYear()}${mes}${numero}`
}

function marcaDeTiempo() {
  return new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
}

function escapar(texto: string) {
  return texto
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\n/g, '\\n')
}

export function enlaceCalendario(evento: Evento) {
  const lineas = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Dos Hermanas//Agenda//ES',
    'BEGIN:VEVENT',
    `UID:evento-${evento.id}@doshermanas-app`,
    `DTSTAMP:${marcaDeTiempo()}`,
    `DTSTART;VALUE=DATE:${sinGuiones(evento.fecha)}`,
    `DTEND;VALUE=DATE:${diaSiguiente(evento.hasta ?? evento.fecha)}`,
    `SUMMARY:${escapar(evento.titulo)}`,
    `LOCATION:${escapar(evento.lugar)}`,
    `DESCRIPTION:${escapar(evento.descripcion)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ]

  return `data:text/calendar;charset=utf-8,${encodeURIComponent(lineas.join('\r\n'))}`
}

export async function compartirEvento(evento: Evento) {
  const texto = `${evento.titulo} (${evento.lugar})`
  const url = `${window.location.origin}/agenda`

  if (navigator.share) {
    try {
      await navigator.share({ title: evento.titulo, text: texto, url })
    } catch {
      return 'cancelado'
    }
    return 'compartido'
  }

  await navigator.clipboard.writeText(`${texto} ${url}`)
  return 'copiado'
}