import { useState } from "react";
import { useSesion } from "../../context/SesionContext";
import { useNavigate } from "react-router-dom";
import { MensajeEstado } from "../../components/atoms/MensajeEstado/MensajeEstado";
import { Encabezado } from "../../components/molecules/Encabezado/Encabezado";
import { ModalConfirmacion } from "../../components/molecules/ModalConfirmacion/ModalConfirmacion";
import { TablaCategorias } from "../../components/organisms/TablaCategorias/TablaCategorias";
import { PlantillaPrivada } from "../../components/templates/PlantillaPrivada/PlantillaPrivada";
import { useCategorias } from "../../context/CategoriasContext";
import { useProductos } from "../../context/ProductosContext";
import { useTituloPagina } from "../../hooks/useTituloPagina";
import { conCantidades } from "../../services/categoriaService";
import { obtenerMensajeError } from "../../services/errores";
import { esAdministrador } from "../../utils/roles";

export default function AdminCategorias() {
  const navigate = useNavigate();
  const categoriasCtx = useCategorias();
  const productosCtx = useProductos();
  const sesion = useSesion();
  useTituloPagina("Gestión de categorías");

  // pendiente se conserva al cerrar el modal para que el mensaje no cambie durante la animación
  const [pendiente, setPendiente] = useState(null);
  const [confirmando, setConfirmando] = useState(false);
  const [error, setError] = useState("");
  const cargando = categoriasCtx.cargando || productosCtx.cargando;

  // se calcula en cada render: si cambia un producto, la cantidad se actualiza sola
  const categorias = conCantidades(categoriasCtx.categorias, productosCtx.productos);

  function pedirConfirmacion(categoria) {
    setPendiente(categoria);
    setConfirmando(true);
  }

  async function eliminar() {
    setConfirmando(false);
    setError("");
    try {
      await categoriasCtx.eliminarCategoria(pendiente.id);
    } catch (error) {
      setError(obtenerMensajeError(error));
    }
  }

  // las cantidades salen de los productos de la API, así que también se recargan
  function refrescar() {
    setError("");
    sesion.verificarSesion();
    categoriasCtx.recargar();
    productosCtx.recargar();
  }

  return (
    <PlantillaPrivada>
      <Encabezado
        titulo="Gestión de categorías"
        subtitulo="Solo se pueden eliminar las categorías sin productos"
        onRefrescar={refrescar}
        refrescando={cargando}
        textoBoton="Añadir Categoría"
        onAccion={() => navigate("/admin/categorias/nueva")}
      />
      <MensajeEstado tipo="error" className="mb-3">
        {error || categoriasCtx.error || productosCtx.error}
      </MensajeEstado>
      {cargando ? (
        <MensajeEstado tipo="neutro">Cargando categorías...</MensajeEstado>
      ) : (
        <TablaCategorias
          categorias={categorias}
          onEditar={(categoria) => navigate(`/admin/categorias/${categoria.valor}/editar`)}
          onEliminar={esAdministrador(sesion.usuario) ? pedirConfirmacion : undefined}
        />
      )}
      <ModalConfirmacion
        visible={confirmando}
        titulo="Confirmar eliminación"
        textoConfirmar="Eliminar"
        variante="danger"
        mensaje={pendiente && `¿Eliminar la categoría "${pendiente.texto}"?`}
        onConfirmar={eliminar}
        onCancelar={() => setConfirmando(false)}
      />
    </PlantillaPrivada>
  );
}
