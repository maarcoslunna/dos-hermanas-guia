import { creditos } from '../datos/creditos'

export function crearSlug(texto: string) {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function rutaFoto(nombre: string) {
  return `/fotos/${crearSlug(nombre)}.jpg`
}

export function creditoDeFoto(nombre: string) {
  return creditos[crearSlug(nombre)]
}