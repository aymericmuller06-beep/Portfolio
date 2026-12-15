import { useParams } from 'react-router-dom'
import NiceVolley from './realisations/NiceVolley'
import BaseConnaissances from './realisations/BaseConnaissances'
import Portfolio from './realisations/Portfolio'
import AP01 from './realisations/AP01'

export default function RealisationDetail() {
  const { id } = useParams()
  const realisationId = parseInt(id)

  switch(realisationId) {
    case 1:
      return <NiceVolley />
    case 2:
      return <BaseConnaissances />
    case 3:
      return <Portfolio />
    case 4:
      return <AP01 />
    default:
      return <NiceVolley />
  }
}

