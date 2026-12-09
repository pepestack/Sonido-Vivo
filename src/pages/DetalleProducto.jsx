import { useNavigate, useParams } from "react-router-dom";
import { MensajeEstado } from "../components/atoms/MensajeEstado/MensajeEstado";
import { AvisoVacio } from "../components/molecules/AvisoVacio/AvisoVacio";
import { FichaProducto } from "../components/organisms/FichaProducto/FichaProducto";
import { LayoutPublico } from "../layouts/LayoutPublico";
import { useCarrito } from "../context/CarritoContext";
import { useProductos } from "../context/ProductosContext";
import { useTituloPagina } from "../hooks/useTituloPagina";

export default function DetalleProducto() {
  const navigate = useNavigate();
  const params = useParams();
  const productosCtx = useProductos();
  const carrito = useCarrito();

  // Los ids de producto ya son strings ("GA001"), igual que useParams, así que no hace falta Number()
  const producto = productosCtx.obtenerProducto(params.id);
  useTituloPagina(producto ? producto.nombre : "Producto no encontrado");

  if (productosCtx.cargando) {
    return (
      <LayoutPublico>
        <MensajeEstado tipo="neutro" className="my-5 text-center">Cargando producto...</MensajeEstado>
      </LayoutPublico>
    );
  }

  if (!producto) {
    return (
      <LayoutPublico>
        <AvisoVacio
          titulo="Producto no encontrado"
          texto={`No existe un producto con el código "${params.id}".`}
          textoBoton="Ir al catálogo"
          onAccion={() => navigate("/catalogo")}
        />
      </LayoutPublico>
    );
  }

  return (
    <LayoutPublico>
      <FichaProducto
        key={producto.id}
        producto={producto}
        enCarrito={carrito.cantidadEnCarrito(producto.id)}
        onAgregar={carrito.agregarAlCarrito}
      />
    </LayoutPublico>
  );
}
