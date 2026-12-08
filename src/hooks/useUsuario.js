import { useEffect, useState } from 'react'
import { obtenerMensajeError } from '../services/errores'
import { obtenerPerfil, obtenerUsuario } from '../services/usuarioService'

// Pide un usuario a la API con cargar(clave) y vuelve a pedirlo si la clave cambia.
// noEncontrado: la API respondió 404 (o el id no es válido)
function useConsultaUsuario(clave, cargar) {
  const [usuario, setUsuario] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [noEncontrado, setNoEncontrado] = useState(false)

  useEffect(() => {
    let vigente = true
    async function pedir() {
      // sin clave (ej. nadie inició sesión) no hay nada que pedir
      if (clave === undefined || clave === null) {
        setCargando(false)
        return
      }
      setCargando(true)
      setError('')
      setNoEncontrado(false)
      try {
        const datos = await cargar(clave)
        if (vigente) setUsuario(datos)
      } catch (error) {
        if (!vigente) return
        const estado = error.response?.status
        if (estado === 404 || estado === 400) setNoEncontrado(true)
        else setError(obtenerMensajeError(error))
      } finally {
        if (vigente) setCargando(false)
      }
    }
    pedir()
    return () => {
      vigente = false
    }
  }, [clave, cargar])

  // setUsuario: para reflejar un cambio hecho en la página (por ejemplo, reactivar la cuenta)
  return { usuario, setUsuario, cargando, error, noEncontrado }
}

// Un usuario cualquiera por su id (solo Administrador)
export function useUsuario(id) {
  return useConsultaUsuario(id, obtenerUsuario)
}

// El perfil de quien tiene la sesión (cualquier rol). idSesion: al cambiar de cuenta se vuelve a pedir
export function usePerfil(idSesion) {
  return useConsultaUsuario(idSesion, obtenerPerfil)
}
