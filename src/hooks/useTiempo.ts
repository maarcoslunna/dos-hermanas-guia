import { useEffect, useState } from 'react'
import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSnow,
  CloudSun,
  Sun,
} from 'lucide-react'

export type Tiempo = {
  temperaturaActual: number
  codigoActual: number
  dias: string[]
  codigos: number[]
  maximas: number[]
  minimas: number[]
}

const URL_TIEMPO =
  'https://api.open-meteo.com/v1/forecast?latitude=37.2833&longitude=-5.9208&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=Europe%2FMadrid'

export function describirCodigo(codigo: number) {
  if (codigo === 0) return { texto: 'Despejado', Icono: Sun }
  if (codigo <= 2) return { texto: 'Poco nuboso', Icono: CloudSun }
  if (codigo === 3) return { texto: 'Nublado', Icono: Cloud }
  if (codigo <= 48) return { texto: 'Niebla', Icono: CloudFog }
  if (codigo <= 57) return { texto: 'Llovizna', Icono: CloudDrizzle }
  if (codigo <= 67) return { texto: 'Lluvia', Icono: CloudRain }
  if (codigo <= 77) return { texto: 'Nieve', Icono: CloudSnow }
  if (codigo <= 82) return { texto: 'Chubascos', Icono: CloudRain }
  if (codigo <= 86) return { texto: 'Nieve', Icono: CloudSnow }
  return { texto: 'Tormenta', Icono: CloudLightning }
}

export function nombreDia(fecha: string) {
  return new Date(`${fecha}T12:00:00`).toLocaleDateString('es-ES', { weekday: 'short' })
}

export function useTiempo() {
  const [tiempo, setTiempo] = useState<Tiempo | null>(null)
  const [hayError, setHayError] = useState(false)

  useEffect(() => {
    fetch(URL_TIEMPO)
      .then((respuesta) => respuesta.json())
      .then((datos) => {
        setTiempo({
          temperaturaActual: datos.current.temperature_2m,
          codigoActual: datos.current.weather_code,
          dias: datos.daily.time,
          codigos: datos.daily.weather_code,
          maximas: datos.daily.temperature_2m_max,
          minimas: datos.daily.temperature_2m_min,
        })
      })
      .catch(() => setHayError(true))
  }, [])

  return { tiempo, hayError }
}