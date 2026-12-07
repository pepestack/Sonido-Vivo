import { generarValor } from '../utils/formato'

// La API maneja { id, nombre }; el front agrega valor (va en la URL y en producto.categoria)
// y usa texto para el nombre, así la lista sirve directo como opciones de un Selector
export function categoriaDesdeRespuesta(api) {
  return { id: api.id, valor: generarValor(api.nombre), texto: api.nombre }
}

export function categoriaRequestDto(texto) {
  return { nombre: texto.trim() }
}
