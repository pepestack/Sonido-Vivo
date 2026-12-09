import { useLocation, useNavigate } from "react-router-dom";
import { PlantillaPublica } from "../components/templates/PlantillaPublica/PlantillaPublica";
import { useCarrito } from "../context/CarritoContext"
import { useSesion } from "../context/SesionContext"
import { esCliente } from "../utils/roles"
import { footerCuenta, footerInfo, menuCuenta, navTienda } from "../data/navegacion"
import { tienda } from "../data/tienda"

// Conecta la PlantillaPublica con la app: sesión, carrito, rutas y datos de navegación
export function LayoutPublico(props) {
  const navigate = useNavigate()
  const location = useLocation()
  const carrito = useCarrito()
  const sesion = useSesion()

  function cerrarSesion() {
    sesion.cerrarSesion()
    navigate('/')
  }

  // con sesión: saludo, su perfil, sus pedidos, acceso al panel solo para el personal y cerrar sesión
  const opcionesCuenta = sesion.usuario
    ? [
        { encabezado: true, texto: `Hola, ${sesion.usuario.nombre}` },
        { texto: 'Mi perfil', ruta: '/perfil' },
        { texto: 'Mis pedidos', ruta: '/mis-pedidos' },
        ...(esCliente(sesion.usuario) ? [] : [{ texto: 'Panel de administración', ruta: '/admin' }]),
        { separador: true },
        { texto: 'Cerrar sesión', accion: cerrarSesion },
      ]
    : menuCuenta

  return (
    <PlantillaPublica
      enlaces={navTienda}
      menuCuenta={opcionesCuenta}
      rutaActual={location.pathname}
      totalItems={carrito.totalItems}
      onNavegar={navigate}
      onBuscar={(texto) => navigate(`/buscar/${encodeURIComponent(texto)}`)}
      enlacesInfo={footerInfo}
      enlacesCuenta={footerCuenta}
      tienda={tienda}
    >
      {props.children}
    </PlantillaPublica>
  )
}
