import { useState } from 'react'
import { Col, Form, Row } from 'react-bootstrap'
import { Boton } from '../../atoms/Boton/Boton'
import { CampoFormulario } from '../../molecules/CampoFormulario/CampoFormulario'

// Rango de fechas para los reportes. desde y hasta: 'AAAA-MM-DD' iniciales;
// onFiltrar({ desde, hasta }) se llama solo si el rango es válido
export function FiltroFechas(props) {
  const [valores, setValores] = useState({ desde: props.desde ?? '', hasta: props.hasta ?? '' })
  const [errores, setErrores] = useState({})

  function manejarCambio(evento) {
    const { id, value } = evento.target
    setValores((actuales) => ({ ...actuales, [id]: value }))
  }

  function manejarEnvio(evento) {
    evento.preventDefault()
    const nuevos = {}
    if (!valores.desde) nuevos.desde = 'Elige la fecha de inicio'
    if (!valores.hasta) nuevos.hasta = 'Elige la fecha de término'
    // el formato AAAA-MM-DD se puede comparar como texto
    if (valores.desde && valores.hasta && valores.desde > valores.hasta)
      nuevos.desde = 'Debe ser anterior o igual a la fecha hasta'
    setErrores(nuevos)
    if (Object.keys(nuevos).length === 0) props.onFiltrar(valores)
  }

  return (
    <Form noValidate onSubmit={manejarEnvio} className="mb-4" aria-label="Filtrar reporte por fechas">
      <Row className="g-3 align-items-start">
        <Col xs={12} sm={6} md={4} lg={3}>
          <CampoFormulario
            id="desde"
            etiqueta="Desde"
            tipo="date"
            valor={valores.desde}
            onChange={manejarCambio}
            error={errores.desde}
            className="mb-0"
          />
        </Col>
        <Col xs={12} sm={6} md={4} lg={3}>
          <CampoFormulario
            id="hasta"
            etiqueta="Hasta"
            tipo="date"
            valor={valores.hasta}
            onChange={manejarCambio}
            error={errores.hasta}
            className="mb-0"
          />
        </Col>
        <Col xs={12} md={4} lg={3} className="align-self-md-end">
          <Boton tipo="submit" variante="success" disabled={props.cargando} className="w-100">
            Filtrar
          </Boton>
        </Col>
      </Row>
    </Form>
  )
}
