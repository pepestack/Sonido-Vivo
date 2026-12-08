import { Col, Row } from 'react-bootstrap'
import { PlantillaPublica } from '../components/templates/PlantillaPublica/PlantillaPublica'
import { Contacto } from '../components/organisms/Contacto/Contacto'
import { MapaTienda } from '../components/organisms/MapaTienda/MapaTienda'
import { tienda } from '../data/tienda'
import { useTituloPagina } from '../hooks/useTituloPagina'
import { guardarMensaje } from '../services/contactoService'

export default function ContactoPage() {
  useTituloPagina('Contacto')

  return (
    <PlantillaPublica>
      <Row className="justify-content-center">
        <Col xs={12} md={8} lg={6}>
          <Contacto onEnviar={guardarMensaje} />
        </Col>
      </Row>
      <Row className="justify-content-center">
        <Col xs={12} xl={10}>
          <MapaTienda tienda={tienda} />
        </Col>
      </Row>
    </PlantillaPublica>
  )
}

