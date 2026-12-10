import { contactos } from '../datos/contactos'
import { espaciosCulturales } from '../datos/cultura'
import { fichas } from '../datos/deporte'
import { eventos } from '../datos/eventos'
import { platos } from '../datos/gastronomia'
import { hitos } from '../datos/historia'
import { lugares } from '../datos/lugares'
import { espaciosNaturales } from '../datos/naturaleza'
import { noticias } from '../datos/noticias'
import { fichasSalud } from '../datos/salud'
import { tramites } from '../datos/tramites'
import { servicios } from '../datos/transporte'

export type Resultado = {
  id: string
  titulo: string
  detalle: string
  seccion: string
  ruta: string
}

const indice: Resultado[] = [
  ...eventos.map((evento) => ({
    id: `evento-${evento.id}`,
    titulo: evento.titulo,
    detalle: `${evento.lugar}. ${evento.descripcion}`,
    seccion: 'Agenda',
    ruta: '/agenda',
  })),
  ...lugares.map((lugar) => ({
    id: `lugar-${lugar.id}`,
    titulo: lugar.nombre,
    detalle: lugar.descripcion,
    seccion: 'Patrimonio',
    ruta: '/visitar/patrimonio',
  })),
  ...hitos.map((hito) => ({
    id: `historia-${hito.id}`,
    titulo: hito.nombre,
    detalle: `${hito.etiqueta}. ${hito.detalle}`,
    seccion: 'Historia',
    ruta: '/visitar/historia',
  })),
  ...espaciosCulturales.map((espacio) => ({
    id: `cultura-${espacio.id}`,
    titulo: espacio.nombre,
    detalle: espacio.detalle,
    seccion: 'Cultura',
    ruta: '/visitar/cultura',
  })),
  ...espaciosNaturales.map((espacio) => ({
    id: `naturaleza-${espacio.id}`,
    titulo: espacio.nombre,
    detalle: espacio.descripcion,
    seccion: 'Naturaleza',
    ruta: '/visitar/naturaleza',
  })),
  ...platos.map((plato) => ({
    id: `plato-${plato.id}`,
    titulo: plato.nombre,
    detalle: `${plato.etiqueta}. ${plato.descripcion}`,
    seccion: 'Gastronomía',
    ruta: '/visitar/gastronomia',
  })),
  ...fichas.map((ficha) => ({
    id: `deporte-${ficha.id}`,
    titulo: ficha.nombre,
    detalle: ficha.detalle,
    seccion: 'Deporte',
    ruta: '/visitar/deporte',
  })),
  ...fichasSalud.map((ficha) => ({
    id: `salud-${ficha.id}`,
    titulo: ficha.nombre,
    detalle: ficha.detalle,
    seccion: 'Salud',
    ruta: '/info/salud',
  })),
  ...tramites.map((tramite) => ({
    id: `tramite-${tramite.id}`,
    titulo: tramite.nombre,
    detalle: tramite.detalle,
    seccion: 'Trámites',
    ruta: '/info/tramites',
  })),
  ...servicios.map((servicio) => ({
    id: `transporte-${servicio.id}`,
    titulo: servicio.nombre,
    detalle: servicio.detalle,
    seccion: 'Transporte',
    ruta: '/info/transporte',
  })),
  ...contactos.map((contacto) => ({
    id: `contacto-${contacto.id}`,
    titulo: contacto.nombre,
    detalle: `${contacto.telefono}. ${contacto.detalle}`,
    seccion: 'Teléfonos',
    ruta: '/info/telefonos',
  })),
  ...noticias.map((noticia) => ({
    id: `noticia-${noticia.id}`,
    titulo: noticia.titulo,
    detalle: noticia.resumen,
    seccion: 'Noticias',
    ruta: '/noticias',
  })),
]

function normalizar(texto: string) {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
}

export function buscar(consulta: string) {
  const palabras = normalizar(consulta).split(/\s+/).filter(Boolean)

  if (palabras.length === 0) return []

  return indice
    .filter((item) => {
      const texto = normalizar(`${item.titulo} ${item.detalle}`)
      return palabras.every((palabra) => texto.includes(palabra))
    })
    .map((item) => {
      const titulo = normalizar(item.titulo)
      const puntos = palabras.filter((palabra) => titulo.includes(palabra)).length
      return { item, puntos }
    })
    .sort((a, b) => b.puntos - a.puntos)
    .map((resultado) => resultado.item)
    .slice(0, 30)
}