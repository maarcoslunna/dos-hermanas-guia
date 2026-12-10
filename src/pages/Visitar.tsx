import { Drama, Landmark, ScrollText, Trophy, TreePine, UtensilsCrossed } from 'lucide-react'
import Teselas, { type Tesela } from '../components/Teselas'
import TituloPagina from '../components/TituloPagina'

const teselas: Tesela[] = [
  {
    ruta: '/visitar/patrimonio',
    titulo: 'Patrimonio',
    detalle: 'Iglesias, palacios y ruinas',
    icono: Landmark,
    estilo: 'rojo',
    ancha: true,
    foto: 'tesela patrimonio',
  },
  {
    ruta: '/visitar/historia',
    titulo: 'Historia',
    detalle: 'De Orippo a hoy',
    icono: ScrollText,
    estilo: 'claro',
    foto: 'tesela historia',
  },
  {
    ruta: '/visitar/cultura',
    titulo: 'Cultura',
    detalle: 'Teatro y bibliotecas',
    icono: Drama,
    estilo: 'claro',
    foto: 'tesela cultura',
  },
  {
    ruta: '/visitar/gastronomia',
    titulo: 'Gastronomía',
    detalle: 'Platos y dulces',
    icono: UtensilsCrossed,
    estilo: 'oscuro',
    foto: 'tesela gastronomia',
  },
  {
    ruta: '/visitar/naturaleza',
    titulo: 'Naturaleza',
    detalle: 'Parques y humedales',
    icono: TreePine,
    estilo: 'claro',
    foto: 'tesela naturaleza',
  },
  {
    ruta: '/visitar/deporte',
    titulo: 'Deporte',
    detalle: 'Instalaciones, clubes y escuelas',
    icono: Trophy,
    estilo: 'claro',
    ancha: true,
    foto: 'tesela deporte',
  },
]

function Visitar() {
  return (
    <div className="flex flex-col gap-6">
      <TituloPagina titulo="Visitar" descripcion="Lo que ver, probar y hacer en Dos Hermanas." />
      <Teselas teselas={teselas} />
      <p className="text-sm text-tinta-suave">
        Fotografías de Wikimedia Commons, recortadas y redimensionadas: Cárdenas y cardenasg (CC
        BY-SA 3.0 y 4.0) y Zarateman (CC0).
      </p>
    </div>
  )
}

export default Visitar