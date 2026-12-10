export function enlaceMapa(consulta: string) {
  return {
    texto: 'Cómo llegar',
    url: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(consulta)}`,
  }
}