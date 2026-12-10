import { Link } from 'react-router-dom'
import { Search } from 'lucide-react'
import escudo from '../assets/escudo.webp'

function Cabecera() {
  return (
    <header className="mx-auto flex max-w-2xl items-center justify-between px-5 pt-[max(1.5rem,env(safe-area-inset-top))]">
      <Link to="/" className="flex items-center gap-3" aria-label="Ir al inicio">
        <img src={escudo} alt="" className="h-9 w-auto" />
        <span className="font-display text-lg font-semibold tracking-tight">Dos Hermanas</span>
      </Link>
      <Link
        to="/buscar"
        aria-label="Buscar"
        className="flex h-10 w-10 items-center justify-center rounded-full border border-tinta active:bg-linea/50"
      >
        <Search size={18} aria-hidden />
      </Link>
    </header>
  )
}

export default Cabecera