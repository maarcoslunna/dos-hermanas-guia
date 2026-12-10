import FilaNoticia from '../components/FilaNoticia'
import TituloPagina from '../components/TituloPagina'
import { noticias } from '../datos/noticias'

function Noticias() {
  return (
    <div className="flex flex-col gap-6">
      <TituloPagina titulo="Noticias" descripcion="Lo último en los medios locales." />
      <ul className="border-t-2 border-tinta">
        {noticias.map((noticia, posicion) => (
          <FilaNoticia key={noticia.id} noticia={noticia} destacada={posicion === 0} />
        ))}
      </ul>
    </div>
  )
}

export default Noticias