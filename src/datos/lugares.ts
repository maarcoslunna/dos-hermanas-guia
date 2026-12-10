export type Lugar = {
  id: number
  nombre: string
  tipo: string
  descripcion: string
  foto?: string
}

export const lugares: Lugar[] = [
  {
    id: 1,
    nombre: 'Parroquia de Santa María Magdalena',
    tipo: 'Patrimonio',
    descripcion:
      'Principal templo del pueblo, con origen en el siglo XVI y reformado en el XVIII. Guarda la venerada imagen de la Virgen de Valme y es protagonista de la Semana Santa nazarena.',
  },
  {
    id: 2,
    nombre: 'Palacio de Alpériz',
    tipo: 'Arquitectura',
    descripcion:
      'Casa palacio neomudéjar de principios del siglo XX, ligada a la familia Alpériz y a su fábrica de tejidos de yute. Uno de los mejores ejemplos de arquitectura civil del pueblo.',
  },
  {
    id: 3,
    nombre: 'Casa Consistorial',
    tipo: 'Arquitectura',
    descripcion:
      'El Ayuntamiento, en la Plaza de la Constitución, es un edificio de estilo regionalista construido entre 1939 y 1942 por los arquitectos Juan Talavera y Heredia y Antonio Delgado y Roig, y restaurado a finales de los años noventa.',
  },
  {
    id: 4,
    nombre: 'Iglesia conventual de Santa Ana',
    tipo: 'Patrimonio',
    descripcion:
      'Templo de la patrona de la ciudad, levantado donde, según la tradición, estaba la cueva en la que se halló la imagen. Es un buen lugar para entender los orígenes de Dos Hermanas.',
  },
  {
    id: 5,
    nombre: 'Ermita de Valme',
    tipo: 'Tradición',
    descripcion:
      'Antigua ermita en el cerro del Cuarto, en la barriada sevillana de Bellavista, a la que la Virgen de Valme regresa cada año en la romería.',
  },
  {
    id: 6,
    nombre: 'Ruinas de Orippo y Torre de los Herberos',
    tipo: 'Yacimiento',
    descripcion:
      'Restos de la antigua ciudad prerromana de Orippo, junto al Polígono Industrial Carretera de la Isla. En lo más alto se alza la Torre de los Herberos, único vestigio de la antigua fortaleza y testigo medieval de la conquista de Sevilla.',
  },
]