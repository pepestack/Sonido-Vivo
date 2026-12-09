import { useEffect } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { PlantillaPrivada } from '../components/templates/PlantillaPrivada/PlantillaPrivada'
import { sidebarPrincipal, sidebarSecundario } from '../data/navegacion'
import { useSesion } from '../context/SesionContext'
import { esAdministrador, esCliente, puedeGestionarPedidos } from '../utils/roles'

// Conecta la PlantillaPrivada con la app: control de acceso al panel, menú según el rol y navegación
export function LayoutPrivado(props) {
  const navigate = useNavigate()
  const location = useLocation()
  const sesion = useSesion()
  const haySesion = Boolean(sesion.usuario)
  const verificarSesion = sesion.verificarSesion

  // al entrar al panel y en cada navegación se confirma con la API que la cuenta sigue activa y con su rol;
  // si no, la sesión se cierra (o cambia de rol) y el control de acceso de abajo redirige
  useEffect(() => {
    if (haySesion) verificarSesion()
  }, [location.pathname, haySesion, verificarSesion])

  // Control de acceso: todas las páginas del panel usan este layout.
  // Sin sesión se va al login (y vuelve aquí al ingresar); un cliente no tiene acceso al panel
  if (!sesion.usuario) {
    return <Navigate to="/login" replace state={{ desde: location.pathname }} />
  }
  if (esCliente(sesion.usuario)) {
    return <Navigate to="/" replace />
  }

  // el menú muestra solo lo que la API permite al rol: Usuarios es solo para el Administrador
  const itemsPrincipales = sidebarPrincipal.filter(({ ruta }) =>
    (ruta !== '/admin/usuarios' || esAdministrador(sesion.usuario)) &&
    (puedeGestionarPedidos(sesion.usuario) || !['/admin/pedidos', '/admin/reportes'].includes(ruta)))

  // al cerrar sesión no se navega aquí: sin sesión, el control de acceso de arriba lleva a /login

  return (
    <PlantillaPrivada
      itemsPrincipales={itemsPrincipales}
      itemsSecundarios={sidebarSecundario}
      rutaActual={location.pathname}
      onNavegar={navigate}
      onCerrarSesion={sesion.cerrarSesion}
    >
      {props.children}
    </PlantillaPrivada>
  )
}
