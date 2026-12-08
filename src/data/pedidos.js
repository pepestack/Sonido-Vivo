export const ESTADOS_PEDIDO = ['En preparación', 'Confirmado', 'Despachado', 'Entregado', 'Cancelado']

export const tiposEntrega = [
  { valor: 'despacho', texto: 'Despacho a domicilio' },
  { valor: 'retiro', texto: 'Retiro en tienda (Viña del Mar)' },
]

// Punto de partida del formulario de checkout; con sesión se completa con los datos del usuario
export const checkoutVacio = {
  nombre: '',
  apellido: '',
  correo: '',
  region: '',
  comuna: '',
  direccion: '',
  metodoPago: 'simulado',
  numeroTarjeta: '',
  vencimiento: '',
  cvv: '',
}

// Pago simulado: esta tarjeta de prueba siempre es rechazada, para mostrar la pantalla de error
export const TARJETA_RECHAZADA = '4000000000000002'

export const metodosPago = [
  { valor: 'simulado', texto: 'Tarjeta (pago simulado)' },
  { valor: 'webpay', texto: 'Webpay (Transbank, modo prueba)' },
]

// Datos públicos de prueba del ambiente de integración de Transbank (no se cobra dinero real)
export const pruebaWebpay = {
  tarjetaAprobada: '4051 8856 0044 6623',
  tarjetaRechazada: '5186 0595 5959 0568',
  cvv: '123',
  rut: '11.111.111-1',
  clave: '123',
}

// Cómo se muestra el pago de un pedido (pago: { metodo, estado } de la API)
export const nombresMetodoPago = { simulado: 'Pago simulado', webpay: 'Webpay' }
export const estadosPago = {
  pendiente: { texto: 'Pago pendiente', variante: 'warning' },
  aprobado: { texto: 'Pagado', variante: 'success' },
  rechazado: { texto: 'Pago rechazado', variante: 'danger' },
}
