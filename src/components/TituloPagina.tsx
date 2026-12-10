type Props = {
  titulo: string
  descripcion: string
}

function TituloPagina({ titulo, descripcion }: Props) {
  return (
    <div>
      <h1 className="font-display text-4xl font-extrabold tracking-tight">{titulo}</h1>
      <p className="mt-2 text-tinta-suave">{descripcion}</p>
    </div>
  )
}

export default TituloPagina