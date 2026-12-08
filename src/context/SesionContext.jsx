import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { alExpirarSesion } from '../services/api'
import * as sesionService from '../services/sesionService'

const SesionContext = createContext(null)

export function SesionProvider(props) {
  const [sesion, setSesion] = useState(() => sesionService.obtenerSesion())

  // se guarda antes de actualizar el estado: así la primera petición de la página siguiente ya lleva el token
  function cambiarSesion(nueva) {
    sesionService.guardarSesion(nueva)
    setSesion(nueva)
  }

  // si la API rechaza el token (expiró o la cuenta se desactivó), la sesión se cierra
  useEffect(() => {
    alExpirarSesion(() => cambiarSesion(null))
    return () => alExpirarSesion(null)
  }, [])

  const usuario = sesion?.usuario ?? null

  // devuelve el usuario si la API acepta las credenciales; si no, lanza el error de Axios
  async function iniciarSesion(correo, contrasena) {
    return abrirSesion(await sesionService.iniciarSesion(correo, contrasena))
  }

  // igual que iniciarSesion, con la credencial del botón de Google (404 si no hay cuenta con ese correo)
  async function iniciarSesionGoogle(credential) {
    return abrirSesion(await sesionService.iniciarSesionGoogle(credential))
  }

  function abrirSesion(datos) {
    const nuevoUsuario = { ...datos.usuario, activo: true }
    cambiarSesion({ token: datos.accessToken, usuario: nuevoUsuario })
    return nuevoUsuario
  }

  function cerrarSesion() {
    cambiarSesion(null)
  }

  // La sesión guardada no se entera si la cuenta se desactivó o cambió de rol: se lo pregunta a la API.
  // Un 401 ya cierra la sesión por alExpirarSesion; un error de red se ignora para no echar a nadie por un corte
  const verificarSesion = useCallback(async () => {
    try {
      const actual = await sesionService.verificarSesion()
      setSesion((previa) => {
        if (!previa || previa.usuario.rol === actual.rol) return previa
        const nueva = { ...previa, usuario: { ...previa.usuario, rol: actual.rol } }
        sesionService.guardarSesion(nueva)
        return nueva
      })
    } catch {
      // sin acción: ver comentario de arriba
    }
  }, [])

  // Tras editar el perfil: el saludo del menú y otros datos guardados de la sesión usan los nuevos.
  // El rol no se toca: solo lo cambia la API y llega por verificarSesion
  function actualizarDatosSesion(datos) {
    setSesion((previa) => {
      if (!previa) return previa
      const nueva = {
        ...previa,
        usuario: { ...previa.usuario, nombre: datos.nombre, apellido: datos.apellido, correo: datos.correo },
      }
      sesionService.guardarSesion(nueva)
      return nueva
    })
  }

  const valor = { usuario, iniciarSesion, iniciarSesionGoogle, cerrarSesion, verificarSesion, actualizarDatosSesion }

  return <SesionContext.Provider value={valor}>{props.children}</SesionContext.Provider>
}

// Hook propio: usuario con sesión iniciada (o null). Uso: const sesion = useSesion()
export function useSesion() {
  const contexto = useContext(SesionContext)
  if (!contexto) {
    throw new Error('useSesion debe usarse dentro de un SesionProvider')
  }
  return contexto
}
