import { NavbarPrincipal } from "../../organisms/NavbarPrincipal/NavbarPrincipal";
import { Footer } from "../../organisms/Footer/Footer";

// Esqueleto de las páginas de la tienda: navbar, contenido y footer.
// Solo ubica los organismos; los enlaces, la sesión y el carrito llegan por props (ver layouts/LayoutPublico)
export function PlantillaPublica(props) {
  return(
    <div className="d-flex flex-column min-vh-100">
      <NavbarPrincipal
        enlaces={props.enlaces}
        menuCuenta={props.menuCuenta}
        rutaActual={props.rutaActual}
        totalItems={props.totalItems}
        onNavegar={props.onNavegar}
        onBuscar={props.onBuscar}
        />
        <main className="main-custom-margin container py-4 mb-5 flex-grow-1">{props.children}</main>
        <Footer
          enlacesInfo={props.enlacesInfo}
          enlacesCuenta={props.enlacesCuenta}
          tienda={props.tienda}
          rutaActual={props.rutaActual}
          onNavegar={props.onNavegar}
        />
    </div>
  )
}
