import { api } from './api'
import { productoDesdeRespuesta, productoRequestDto } from '../dto/producto.dto'
import { tienePromocion } from '../utils/precios'

export async function listarProductos() {
  const respuesta = await api.get('/productos')
  return respuesta.data.map(productoDesdeRespuesta)
}

// Productos con el stock en su nivel crítico o por debajo; lo filtra la API (solo Administrador y Vendedor)
export async function listarCriticos() {
  const respuesta = await api.get('/productos', { params: { critico: true } })
  return respuesta.data.map(productoDesdeRespuesta)
}

export async function crearProducto(producto, nombreCategoria) {
  const respuesta = await api.post('/productos', productoRequestDto(producto, nombreCategoria))
  return productoDesdeRespuesta(respuesta.data)
}

export async function modificarProducto(idApi, producto, nombreCategoria) {
  const respuesta = await api.put(`/productos/${idApi}`, productoRequestDto(producto, nombreCategoria))
  return productoDesdeRespuesta(respuesta.data)
}

export async function eliminarProducto(idApi) {
  await api.delete(`/productos/${idApi}`)
}

export function agregar(productos, nuevo) {
  return [...productos, nuevo]
}

export function reemplazar(productos, id, actualizado) {
  return productos.map((producto) => (producto.id === id ? actualizado : producto))
}

export function eliminar(productos, id) {
  return productos.filter((producto) => producto.id !== id)
}

// Productos que se están acabando: los que tienen el stock en su nivel crítico o por debajo
export function productosCriticos(productos) {
  return productos.filter((producto) => producto.stock <= producto.stockCritico)
}

// Productos en promoción: los que tienen precioPromocional
export function productosEnOferta(productos) {
  return productos.filter(tienePromocion)
}
