import { useState } from 'react'
import { NavbarAdmin } from '../../organisms/NavbarAdmin/NavbarAdmin'
import { SidebarAdmin } from '../../organisms/SidebarAdmin/SidebarAdmin'
import { Footer } from '../../organisms/Footer/Footer'
import { ModalConfirmacion } from '../../molecules/ModalConfirmacion/ModalConfirmacion'

// Esqueleto del panel: navbar, sidebar, contenido, footer y el modal para cerrar sesión.
// Solo guarda estado de la interfaz (sidebar abierto, modal visible); la sesión, los permisos
// y la navegación llegan por props (ver layouts/LayoutPrivado)
export function PlantillaPrivada(props) {
  const [menuAbierto, setMenuAbierto] = useState(false)
  // el botón "Cerrar Sesión" solo abre el modal; la sesión se cierra al confirmar
  const [confirmandoSalida, setConfirmandoSalida] = useState(false)

  // cierra el sidebar en móvil al elegir una opción
  function navegar(ruta) {
    setMenuAbierto(false)
    props.onNavegar(ruta)
  }

  function cerrarSesion() {
    setConfirmandoSalida(false)
    props.onCerrarSesion()
  }

  return (
    <div className="d-flex flex-column min-vh-100">
      {/* d-print-none: al imprimir (ej. una boleta) solo sale el contenido principal */}
      <div className="d-print-none">
        <NavbarAdmin
          menuAbierto={menuAbierto}
          onAlternarMenu={() => setMenuAbierto((abierto) => !abierto)}
          onNavegar={navegar}
          onCerrarSesion={() => setConfirmandoSalida(true)}
        />
      </div>
      <div className="d-flex flex-grow-1 position-relative">
        <SidebarAdmin
          abierto={menuAbierto}
          itemsPrincipales={props.itemsPrincipales}
          itemsSecundarios={props.itemsSecundarios}
          rutaActual={props.rutaActual}
          onNavegar={navegar}
          onCerrar={() => setMenuAbierto(false)}
        />
        <main className="container my-5 pt-2 pt-lg-4 overflow-hidden">{props.children}</main>
      </div>
      <div className="d-print-none">
        <Footer compacto />
      </div>
      <ModalConfirmacion
        visible={confirmandoSalida}
        titulo="Cerrar sesión"
        mensaje="¿Seguro que quieres cerrar tu sesión?"
        textoConfirmar="Cerrar sesión"
        variante="danger"
        onConfirmar={cerrarSesion}
        onCancelar={() => setConfirmandoSalida(false)}
      />
    </div>
  )
}
