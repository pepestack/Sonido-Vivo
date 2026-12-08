import { Alert, Card, Col, Form, Row } from 'react-bootstrap'
import { Boton } from '../../atoms/Boton/Boton'
import { Texto } from '../../atoms/Texto/Texto'
import { Titulo } from '../../atoms/Titulo/Titulo'
import { CampoFormulario } from '../../molecules/CampoFormulario/CampoFormulario'
import { CamposDireccion } from '../CamposDireccion/CamposDireccion'
import { useFormulario } from '../../../hooks/useFormulario'
import { checkoutVacio, metodosPago, pruebaWebpay, TARJETA_RECHAZADA } from '../../../data/pedidos'
import { formatoDinero } from '../../../utils/formato'
import { LARGO_MAXIMO_CORREO, sinEspacios, sinErrores, validarCheckout } from '../../../utils/validaciones'

// Organismo: datos de la persona, entrega y pago (tarjeta simulada o Webpay en modo prueba).
// valoresIniciales: datos para autocompletar (el usuario con sesión); se mezclan sobre checkoutVacio
// regiones, comunasDe(region) y tiposEntrega llegan por props; total: monto que muestra el botón
// tipoEntrega lo guarda la página (cambia el total del resumen); el formulario solo lo muestra
// onCambiarEntrega(tipo): avisa a la página cuando la persona elige otra entrega
// onEnviar(datos): { cliente, entrega, metodoPago }; con tarjeta simulada solo se llama si se aprueba
export function FormularioCheckout(props) {
  const formulario = useFormulario({ ...checkoutVacio, ...props.valoresIniciales })
  const valores = formulario.valores
  const errores = formulario.errores
  const conDespacho = props.tipoEntrega !== 'retiro'
  // con Webpay la tarjeta se ingresa en la página de Transbank, no en este formulario
  const conWebpay = valores.metodoPago === 'webpay'

  function manejarEntrega(evento) {
    formulario.setErrores((actuales) => ({ ...actuales, tipoEntrega: '' }))
    props.onCambiarEntrega(evento.target.value)
  }

  function manejarEnvio(evento) {
    evento.preventDefault()
    if (props.comprando) return
    const nuevos = validarCheckout({ ...valores, tipoEntrega: props.tipoEntrega })
    formulario.setErrores(nuevos)
    if (!sinErrores(nuevos)) return

    const entrega = conDespacho
      ? { tipo: 'despacho', region: valores.region, comuna: valores.comuna, direccion: valores.direccion.trim() }
      : { tipo: 'retiro' }
    if (!conWebpay && sinEspacios(valores.numeroTarjeta) === TARJETA_RECHAZADA) {
      props.onPagoRechazado()
      return
    }

    props.onEnviar({
      cliente: { nombre: valores.nombre.trim(), apellido: valores.apellido.trim(), correo: valores.correo.trim() },
      entrega,
      metodoPago: valores.metodoPago,
    })
  }

  return (
    <Card className="shadow p-4">
      <Form noValidate onSubmit={manejarEnvio}>
        <Titulo nivel={2} className="h5 fw-bold mb-3">Datos personales</Titulo>
        <Row>
          <Col xs={12} md={6}>
            <CampoFormulario
              id="nombre"
              etiqueta="Nombre"
              maxLength={50}
              requerido
              valor={valores.nombre}
              onChange={formulario.manejarCambio}
              error={errores.nombre}
            />
          </Col>
          <Col xs={12} md={6}>
            <CampoFormulario
              id="apellido"
              etiqueta="Apellidos"
              maxLength={100}
              requerido
              valor={valores.apellido}
              onChange={formulario.manejarCambio}
              error={errores.apellido}
            />
          </Col>
        </Row>
        <CampoFormulario
          id="correo"
          etiqueta="Correo electrónico"
          tipo="email"
          placeholder="tucorreo@gmail.com"
          maxLength={LARGO_MAXIMO_CORREO}
          requerido
          valor={valores.correo}
          onChange={formulario.manejarCambio}
          error={errores.correo}
        />

        <Titulo nivel={2} className="h5 fw-bold mt-4 mb-3">Entrega</Titulo>
        <CampoFormulario
          id="tipoEntrega"
          etiqueta="¿Cómo quieres recibir tu compra?"
          tipo="select"
          requerido
          opciones={props.tiposEntrega}
          valor={props.tipoEntrega}
          onChange={manejarEntrega}
          error={errores.tipoEntrega}
        />
        {conDespacho ? (
          <CamposDireccion formulario={formulario} regiones={props.regiones} comunasDe={props.comunasDe} />
        ) : (
          <Texto className="text-muted">
            Retiras en nuestra tienda de Viña del Mar presentando tu número de pedido. El retiro no tiene costo.
          </Texto>
        )}

        <Titulo nivel={2} className="h5 fw-bold mt-4 mb-3">Pago</Titulo>
        <CampoFormulario
          id="metodoPago"
          etiqueta="Método de pago"
          tipo="select"
          opciones={metodosPago}
          valor={valores.metodoPago}
          onChange={formulario.manejarCambio}
        />
        {conWebpay ? (
          <Alert variant="info" className="small">
            <p className="mb-2">
              Te llevaremos a Webpay (Transbank) en <strong>modo prueba</strong>: no se cobra dinero real.
              Usa estos datos de prueba:
            </p>
            <ul className="mb-0">
              <li>Tarjeta aprobada: <span className="font-monospace">{pruebaWebpay.tarjetaAprobada}</span>, CVV {pruebaWebpay.cvv}, cualquier vencimiento</li>
              <li>Tarjeta rechazada: <span className="font-monospace">{pruebaWebpay.tarjetaRechazada}</span></li>
              <li>Si pide autenticación: RUT {pruebaWebpay.rut} y clave {pruebaWebpay.clave}</li>
            </ul>
          </Alert>
        ) : (
          <>
            <Row>
              <Col xs={12} md={6}>
                <CampoFormulario
                  id="numeroTarjeta"
                  etiqueta="Número de tarjeta"
                  placeholder="4111 1111 1111 1111"
                  maxLength={19}
                  requerido
                  valor={valores.numeroTarjeta}
                  onChange={formulario.manejarCambio}
                  error={errores.numeroTarjeta}
                />
              </Col>
              <Col xs={6} md={3}>
                <CampoFormulario
                  id="vencimiento"
                  etiqueta="Vencimiento"
                  placeholder="MM/AA"
                  maxLength={5}
                  requerido
                  valor={valores.vencimiento}
                  onChange={formulario.manejarCambio}
                  error={errores.vencimiento}
                />
              </Col>
              <Col xs={6} md={3}>
                <CampoFormulario
                  id="cvv"
                  etiqueta="CVV"
                  tipo="password"
                  placeholder="123"
                  maxLength={3}
                  requerido
                  valor={valores.cvv}
                  onChange={formulario.manejarCambio}
                  error={errores.cvv}
                />
              </Col>
            </Row>
            <Texto className="small text-muted">
              Pago simulado: cualquier tarjeta de 16 dígitos es aprobada, salvo la {TARJETA_RECHAZADA}, que siempre es rechazada.
            </Texto>
          </>
        )}

        <Boton variante="success" tipo="submit" className="w-100 mt-2" disabled={props.comprando}>
          {props.comprando
            ? (conWebpay ? 'Conectando con Webpay…' : 'Procesando compra…')
            : `${conWebpay ? 'Pagar con Webpay' : 'Pagar'} ${formatoDinero(props.total)}`}
        </Boton>
      </Form>
    </Card>
  )
}
