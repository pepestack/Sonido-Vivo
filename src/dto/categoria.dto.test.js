import { describe, it, expect } from 'vitest'
import { categoriaDesdeRespuesta, categoriaRequestDto } from './categoria.dto'

describe('categoria.dto', () => {
  it('arma el valor de la URL a partir del nombre que envía la API', () => {
    expect(categoriaDesdeRespuesta({ id: 4, nombre: 'Baterías' })).toEqual({
      id: 4,
      valor: 'baterias',
      texto: 'Baterías',
    })
  })

  it('envía solo el nombre, sin espacios sobrantes', () => {
    expect(categoriaRequestDto('  Vientos ')).toEqual({ nombre: 'Vientos' })
  })
})
