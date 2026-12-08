import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MensajeEstado } from "../../components/atoms/MensajeEstado/MensajeEstado";
import { Encabezado } from "../../components/molecules/Encabezado/Encabezado";
import { TablaProductos } from "../../components/organisms/TablaProductos/TablaProductos";
import { PlantillaPrivada } from "../../components/templates/PlantillaPrivada/PlantillaPrivada";
import { useCategorias } from "../../context/CategoriasContext";
import { useSesion } from "../../context/SesionContext";
import { useTituloPagina } from "../../hooks/useTituloPagina";
import { obtenerMensajeError } from "../../services/errores";
import { listarCriticos } from "../../services/productoService";

export default function AdminCriticos() {
  const navigate = useNavigate();
  const categoriasCtx = useCategorias();
  const sesion = useSesion();
  const [criticos, setCriticos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  useTituloPagina("Productos críticos");

  // revision: subirla vuelve a pedir el listado (botón de refrescar)
  const [revision, setRevision] = useState(0);

  // la API filtra los productos con stock igual o menor a su stock crítico guardado en la base de datos.
  // vigente: false si la página se desmontó o se volvió a pedir antes de que respondiera la API
  useEffect(() => {
    let vigente = true;
    listarCriticos()
      .then((datos) => {
        if (vigente) setCriticos(datos);
      })
      .catch((error) => {
        if (vigente) setError(obtenerMensajeError(error));
      })
      .finally(() => {
        if (vigente) setCargando(false);
      });
    return () => {
      vigente = false;
    };
  }, [revision]);

  function refrescar() {
    setCargando(true);
    setError("");
    sesion.verificarSesion();
    setRevision((actual) => actual + 1);
  }

  return (
    <PlantillaPrivada>
      <Encabezado
        titulo="Productos críticos"
        subtitulo="Productos con stock igual o menor a su stock crítico"
        onRefrescar={refrescar}
        refrescando={cargando}
      />
      <MensajeEstado tipo="error" className="mb-3">{error}</MensajeEstado>
      {cargando ? (
        <MensajeEstado tipo="neutro">Cargando productos...</MensajeEstado>
      ) : (
        <TablaProductos
          categorias={categoriasCtx.categorias}
          productos={criticos}
          onVer={(producto) => navigate(`/admin/productos/${producto.id}`)}
          onEditar={(producto) => navigate(`/admin/productos/${producto.id}/editar`)}
        />
      )}
    </PlantillaPrivada>
  );
}
