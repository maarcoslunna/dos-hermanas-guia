import { Link } from 'react-router-dom'

function AccesoTransporte() {
  return (
    <section className="px-6">
      <h2 className="font-display text-2xl font-semibold">Moverte</h2>
      <Link to="/info/transporte" className="mt-4 block border-y border-linea py-5">
        <span className="block text-sm font-semibold text-rojo">Gratis en 2027</span>
        <span className="mt-1 block font-display text-xl font-semibold leading-snug">
          Autobuses urbanos sin pagar billete
        </span>
        <span className="mt-1 block text-tinta-suave">
          Con la tarjeta del Consorcio. Consulta también tren, metro y autobuses metropolitanos.
        </span>
        <span className="mt-3 inline-block text-sm font-semibold underline underline-offset-4">
          Ver todo el transporte
        </span>
      </Link>
    </section>
  )
}

export default AccesoTransporte