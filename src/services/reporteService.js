import { api } from './api'

// Reporte de ventas calculado por la API (solo Administrador y Vendedor).
// desde y hasta: 'AAAA-MM-DD'; vacíos = la API usa los últimos 30 días
export async function obtenerVentas({ desde, hasta } = {}, signal) {
  const respuesta = await api.get('/reportes/ventas', {
    params: { desde: desde || undefined, hasta: hasta || undefined },
    signal,
  })
  return respuesta.data
}
