import { api } from './api'
import { CLAVES, guardar, leer } from '../utils/almacenamiento'

// { token, usuario } de la última sesión iniciada; null = nadie inició sesión
export function obtenerSesion() {
  const sesion = leer(CLAVES.sesion, null)
  return sesion?.token ? sesion : null
}

export function guardarSesion(sesion) {
  guardar(CLAVES.sesion, sesion)
}

// ID de cliente OAuth de Google; vacío = no se muestra "Continuar con Google"
export const GOOGLE_CLIENT_ID = (import.meta.env.VITE_GOOGLE_CLIENT_ID ?? '').trim()

// credential: ID token que entrega el botón de Google. La API responde como el login normal,
// o 404 con { nombre, apellido, correo } en detalles si no hay cuenta con ese correo
export async function iniciarSesionGoogle(credential) {
  const respuesta = await api.post('/auth/google', { credential })
  return respuesta.data
}

export async function iniciarSesion(correo, contrasena) {
  const respuesta = await api.post('/auth/login', { correo, contrasena })
  return respuesta.data
}

// { id, rol } actuales según la API; si la cuenta se desactivó o el token no sirve, responde 401
export async function verificarSesion() {
  const respuesta = await api.get('/auth/sesion')
  return respuesta.data.usuario
}

export async function registrar(dto) {
  const respuesta = await api.post('/auth/registro', dto)
  return respuesta.data
}
