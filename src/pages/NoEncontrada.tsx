import { Link } from 'react-router-dom'
import TituloPagina from '../components/TituloPagina'

function NoEncontrada() {
  return (
    <div className="flex flex-col items-start gap-6">
      <TituloPagina
        titulo="Página no encontrada"
        descripcion="La dirección que buscas no existe o ha cambiado de sitio."
      />
      <Link
        to="/"
        className="rounded-full bg-rojo px-6 py-3 font-semibold text-white active:opacity-90"
      >
        Volver al inicio
      </Link>
    </div>
  )
}

export default NoEncontrada