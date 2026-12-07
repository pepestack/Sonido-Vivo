import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import * as categoriaService from '../services/categoriaService'
import { obtenerMensajeError } from '../services/errores'
import { nombreCategoria as buscarNombre } from '../utils/formato'

const CategoriasContext = createContext(null)

export function CategoriasProvider(props) {
  const [categorias, setCategorias] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  const recargar = useCallback(async () => {
    setCargando(true)
    setError('')
    try {
      setCategorias(await categoriaService.listarCategorias())
    } catch (error) {
      setError(obtenerMensajeError(error))
    } finally {
      setCargando(false)
    }
  }, [])

  useEffect(() => {
    recargar()
  }, [recargar])

  function obtenerCategoria(valorCategoria) {
    return categorias.find((categoria) => categoria.valor === valorCategoria)
  }

  // nombre visible de una categoría, usando las categorías actuales (incluye las creadas por el admin)
  function nombreCategoria(valorCategoria) {
    return buscarNombre(valorCategoria, categorias)
  }

  // primero responde la API y después cambia el estado: si falla, la pantalla no muestra algo que no se guardó
  async function agregarCategoria(texto) {
    const creada = await categoriaService.crearCategoria(texto)
    setCategorias((actuales) => categoriaService.agregar(actuales, creada))
  }

  async function actualizarCategoria(id, texto) {
    const actualizada = await categoriaService.modificarCategoria(id, texto)
    setCategorias((actuales) => categoriaService.reemplazar(actuales, actualizada))
  }

  async function eliminarCategoria(id) {
    await categoriaService.eliminarCategoria(id)
    setCategorias((actuales) => categoriaService.eliminar(actuales, id))
  }

  const valor = {
    categorias,
    cargando,
    error,
    recargar,
    obtenerCategoria,
    nombreCategoria,
    agregarCategoria,
    actualizarCategoria,
    eliminarCategoria,
  }

  return <CategoriasContext.Provider value={valor}>{props.children}</CategoriasContext.Provider>
}

export function useCategorias() {
  const contexto = useContext(CategoriasContext)
  if (!contexto) {
    throw new Error('useCategorias debe usarse dentro de un CategoriasProvider')
  }
  return contexto
}
