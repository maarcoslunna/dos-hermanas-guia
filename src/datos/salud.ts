import { enlaceMapa } from '../utilidades/mapas'

export type SeccionSalud = 'centros' | 'hospital' | 'farmacias'

export type FichaSalud = {
  id: number
  seccion: SeccionSalud
  nombre: string
  detalle: string
  etiqueta?: string
  enlace?: {
    texto: string
    url: string
  }
}

export const nombresSeccionSalud: Record<SeccionSalud, string> = {
  centros: 'Centros de salud',
  hospital: 'Hospital',
  farmacias: 'Farmacias',
}

export const fichasSalud: FichaSalud[] = [
  {
    id: 1,
    seccion: 'centros',
    nombre: 'Centro de Salud Doña Mercedes',
    etiqueta: 'Atención primaria',
    detalle: 'Calle Segovia, 32.',
    enlace: enlaceMapa('Centro de Salud Doña Mercedes, Calle Segovia 32, Dos Hermanas'),
  },
  {
    id: 2,
    seccion: 'centros',
    nombre: 'Centro de Salud San Hilario',
    etiqueta: 'Atención primaria',
    detalle: 'Calle Esperanza, s/n.',
    enlace: enlaceMapa('Centro de Salud San Hilario, Calle Esperanza, Dos Hermanas'),
  },
  {
    id: 3,
    seccion: 'centros',
    nombre: 'Centro de Salud Santa Ana',
    etiqueta: 'Atención primaria',
    detalle: 'Calle Antonia Díaz, 17, planta 1.ª.',
    enlace: enlaceMapa('Centro de Salud Santa Ana, Calle Antonia Díaz 17, Dos Hermanas'),
  },
  {
    id: 4,
    seccion: 'centros',
    nombre: 'Centro de Salud Las Portadas',
    etiqueta: 'Atención primaria',
    detalle: 'Calle Virgen de la Encarnación, s/n.',
    enlace: enlaceMapa('Centro de Salud Las Portadas, Calle Virgen de la Encarnación, Dos Hermanas'),
  },
  {
    id: 5,
    seccion: 'centros',
    nombre: 'Centro de Salud Los Montecillos',
    etiqueta: 'Atención primaria',
    detalle: 'Calle Torre de Doña María, s/n.',
    enlace: enlaceMapa('Centro de Salud Los Montecillos, Calle Torre de Doña María, Dos Hermanas'),
  },
  {
    id: 6,
    seccion: 'centros',
    nombre: 'Centro de Salud Montequinto',
    etiqueta: 'Atención primaria',
    detalle: 'Avenida Los Pinos, s/n (Montequinto).',
    enlace: enlaceMapa('Centro de Salud Montequinto, Avenida Los Pinos, Dos Hermanas'),
  },
  {
    id: 7,
    seccion: 'centros',
    nombre: 'Centro de Salud Olivar de Quintos',
    etiqueta: 'Atención primaria',
    detalle: 'Calle Hierbabuena, s/n (Quintos).',
    enlace: enlaceMapa('Centro de Salud Olivar de Quintos, Calle Hierbabuena, Dos Hermanas'),
  },
  {
    id: 8,
    seccion: 'hospital',
    nombre: 'Centro Periférico de Especialidades Santa Ana',
    etiqueta: 'Especialistas',
    detalle: 'Calle Antonia Díaz, 17. Consultas de especialistas sin salir de Dos Hermanas.',
    enlace: enlaceMapa('Centro Periférico de Especialidades Santa Ana, Calle Antonia Díaz 17, Dos Hermanas'),
  },
  {
    id: 9,
    seccion: 'hospital',
    nombre: 'Hospital Universitario Virgen de Valme',
    etiqueta: 'Hospital',
    detalle:
      'Carretera de Cádiz, km 548,9 (Sevilla). Es el hospital del Área de Gestión Sanitaria Sur de Sevilla. Pregunta en tu centro de salud cuál es tu hospital de referencia.',
    enlace: enlaceMapa('Hospital Universitario Virgen de Valme, Sevilla'),
  },
  {
    id: 10,
    seccion: 'farmacias',
    nombre: 'Farmacias de guardia',
    etiqueta: 'Cambian cada día',
    detalle:
      'La farmacia de guardia cambia a diario. Consulta cuál te corresponde hoy en la web del Colegio de Farmacéuticos de Sevilla.',
    enlace: { texto: 'Ver farmacias de guardia', url: 'https://www.farmaceuticosdesevilla.es' },
  },
]