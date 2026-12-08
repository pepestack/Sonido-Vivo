import { Card, Col, Row } from 'react-bootstrap'
import { Boton } from '../../atoms/Boton/Boton'
import { Icono } from '../../atoms/Icono/Icono'
import { Texto } from '../../atoms/Texto/Texto'
import { Titulo } from '../../atoms/Titulo/Titulo'

// Mapa interactivo (OpenStreetMap) con la ubicación de la tienda, que también es el punto de retiro.
// tienda: { nombre, direccion, comuna, region, horario, referencia, mapaEmbebido, comoLlegar, verMapaGrande }
export function MapaTienda(props) {
  const tienda = props.tienda

  return (
    <Card as="section" className="shadow border-0 my-4" aria-labelledby="titulo-mapa-tienda">
      <Card.Header as="header" className="text-center custom-lb-container text-dark py-3 border-bottom">
        <Titulo nivel={2} className="h4 mb-0">
          <span id="titulo-mapa-tienda">Visítanos en {tienda.comuna}</span>
        </Titulo>
      </Card.Header>
      <Card.Body>
        <Row className="g-4 align-items-center">
          <Col xs={12} lg={7}>
            <div className="ratio ratio-16x9 rounded overflow-hidden border">
              <iframe
                src={tienda.mapaEmbebido}
                title={`Mapa con la ubicación de la tienda ${tienda.nombre} en ${tienda.comuna}`}
                loading="lazy"
              />
            </div>
          </Col>
          <Col xs={12} lg={5}>
            <Texto className="text-uppercase small fw-bold text-muted mb-1">Tienda y punto de retiro</Texto>
            <Titulo nivel={3} className="h5">{tienda.nombre}</Titulo>
            <address className="mb-3">
              <Icono icono="bi bi-geo-alt-fill" className="me-2 text-danger" />
              {tienda.direccion}, {tienda.comuna}
              <br />
              <span className="ms-4">{tienda.region}</span>
            </address>
            <Texto className="mb-2">
              <Icono icono="bi bi-clock" className="me-2" />
              {tienda.horario}
            </Texto>
            <Texto className="text-muted small">{tienda.referencia}</Texto>
            <Texto className="small">
              Si eliges <strong>retiro en tienda</strong> al comprar, retiras tu pedido aquí y puedes seguir su estado
              en "Mis pedidos". Al resto de Chile lo despachamos a domicilio.
            </Texto>
            <div className="d-flex flex-wrap gap-2">
              <Boton href={tienda.comoLlegar} externo variante="naranja">
                <Icono icono="bi bi-sign-turn-right" className="me-2" />
                Cómo llegar
              </Boton>
              <Boton href={tienda.verMapaGrande} externo variante="outline-secondary">
                Ver mapa más grande
              </Boton>
            </div>
          </Col>
        </Row>
      </Card.Body>
    </Card>
  )
}
