import { Navigate } from 'react-router-dom'
import { useSesion } from '../../../context/SesionContext'
import { esAdministrador } from '../../../utils/roles'

// Protege rutas del panel que solo puede usar un Administrador (ej. gestión de usuarios).
// Con sesión de otro rol se vuelve al inicio del panel; sin sesión se deja pasar
// y la PlantillaPrivada de la página se encarga de mandar al login
export function RutaSoloAdministrador(props) {
  const sesion = useSesion()

  if (sesion.usuario && !esAdministrador(sesion.usuario)) {
    return <Navigate to="/admin" replace />
  }

  return props.children
}
