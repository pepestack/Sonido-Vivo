import { api } from './api'
import { categoriaDesdeRespuesta, categoriaRequestDto } from '../dto/categoria.dto'

// categorías: [{ id, valor, texto }]. id es el de la API; valor va en la URL y en producto.categoria

export async function listarCategorias() {
  const respuesta = await api.get('/categorias')
  return respuesta.data.map(categoriaDesdeRespuesta)
}

export async function crearCategoria(texto) {
  const respuesta = await api.post('/categorias', categoriaRequestDto(texto))
  return categoriaDesdeRespuesta(respuesta.data)
}

export async function modificarCategoria(id, texto) {
  const respuesta = await api.put(`/categorias/${id}`, categoriaRequestDto(texto))
  return categoriaDesdeRespuesta(respuesta.data)
}

export async function eliminarCategoria(id) {
  await api.delete(`/categorias/${id}`)
}

export function agregar(categorias, nueva) {
  return [...categorias, nueva]
}

export function reemplazar(categorias, actualizada) {
  return categorias.map((categoria) => (categoria.id === actualizada.id ? actualizada : categoria))
}

export function eliminar(categorias, id) {
  return categorias.filter((categoria) => categoria.id !== id)
}

// Agrega a cada categoría cuántos productos tiene: [{ id, valor, texto, cantidad }]
export function conCantidades(categorias, productos) {
  return categorias.map((categoria) => ({
    ...categoria,
    cantidad: productos.filter((producto) => producto.categoria === categoria.valor).length,
  }))
}
