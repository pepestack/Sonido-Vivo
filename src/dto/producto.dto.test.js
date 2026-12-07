import { describe, it, expect } from 'vitest'
import { productoRequestDto } from './producto.dto'

describe('productoRequestDto', () => {
  it('envía el nombre de la categoría que recibe, aunque la haya creado el admin', () => {
    const producto = {
      id: 'vi001', nombre: 'Flauta', marca: 'Yamaha', modelo: 'YFL', descripcion: '',
      categoria: 'instrumentos-de-viento', precio: 1000, precioPromocional: null, stock: 1, imagen: null,
    }

    expect(productoRequestDto(producto, 'Instrumentos de Viento').categoria).toBe('Instrumentos de Viento')
  })
})
