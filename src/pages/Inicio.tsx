import AccesoTransporte from '../components/AccesoTransporte'
import AccesosRapidos from '../components/AccesosRapidos'
import Portada from '../components/Portada'
import ProximoEvento from '../components/ProximoEvento'
import Pronostico from '../components/Pronostico'
import RinconDelDia from '../components/RinconDelDia'
import { useTiempo } from '../hooks/useTiempo'

function Inicio() {
  const { tiempo, hayError } = useTiempo()

  return (
    <div className="flex flex-col gap-12">
      <div className="flex flex-col gap-6">
        <Portada tiempo={tiempo} />
        <AccesosRapidos />
      </div>
      <ProximoEvento />
      <RinconDelDia />
      <AccesoTransporte />
      <Pronostico tiempo={tiempo} hayError={hayError} />
    </div>
  )
}

export default Inicio