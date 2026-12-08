import { Col, Container, Row } from "react-bootstrap";
import { Icono } from "../../atoms/Icono/Icono";
import { Titulo } from "../../atoms/Titulo/Titulo";
import { ListaEnlaces } from "../../molecules/ListaEnlaces/ListaEnlaces";
import { Texto } from "../../atoms/Texto/Texto";
import { FormularioNewsletter } from "../../molecules/FormularioNewsletter/FormularioNewsletter";
import { esRutaActiva } from "../../../utils/rutas";
import { tienda } from "../../../data/tienda";

export function Footer(props) {
  const barraInferior = (
    <div className={props.compacto ? 'bg-dark' : 'bg-dark mt-5'}>
      <Container>
        <Row className="py-3 text-white">
          <Col xs={12} md={6} className="text-center text-md-start">
            <Texto className="mb-0">&copy; 2026 Sonido Vivo</Texto>
          </Col>
          <Col xs={12} md={6} className="text-center text-md-end">
            <Texto className="mb-0">DSY1104</Texto>
          </Col>
        </Row>
      </Container>
    </div>
  )

  if (props.compacto) {
    return <footer>{barraInferior}</footer>
  }

  function marcarRutaActual(enlaces) {
    return enlaces.map((enlace) => ({
      ...enlace,
      deshabilitado: enlace.deshabilitado
        || (props.rutaActual && esRutaActiva(props.rutaActual, enlace.ruta, true)),
    }))
  }

  return (
    <footer className="footer pt-5">
      <Container>
        <Row className="g-4 text-white">
          <Col xs={12} md={6} lg={3}>
            <Titulo nivel={3}>Sonido Vivo</Titulo>
            <address className="mb-3">
              <Icono icono="bi bi-geo-alt-fill" className="me-2" />
              {tienda.direccion}, {tienda.comuna}
              <br />
              <Icono icono="bi bi-clock" className="me-2" />
              {tienda.horario}
            </address>
            <div className="mb-4">
              <Icono icono="fa-brands fa-cc-visa fa-2x" className="me-2" />
              <Icono icono="fa-brands fa-cc-mastercard fa-2x" />
            </div>
          </Col>

          <Col xs={12} md={6} lg={2}>
            <ListaEnlaces titulo="Información" enlaces={marcarRutaActual(props.enlacesInfo)} onNavegar={props.onNavegar} />
          </Col>

          <Col xs={12} md={6} lg={3}>
            <ListaEnlaces titulo="Mi Cuenta" enlaces={marcarRutaActual(props.enlacesCuenta)} onNavegar={props.onNavegar} />
          </Col>

          <Col xs={12} md={6} lg={4}>
            <Titulo nivel={3}>Newsletter</Titulo>
            <Texto className="mb-4">¡Suscríbete al Newsletter y entérate primero de nuestras ofertas!</Texto>
            <FormularioNewsletter />
          </Col>
        </Row>
      </Container>

      {barraInferior}
    </footer>
  )
}
