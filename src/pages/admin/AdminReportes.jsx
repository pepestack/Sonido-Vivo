import { useEffect, useState } from "react";
import { Col, Row } from "react-bootstrap";
import { Navigate } from "react-router-dom";
import { MensajeEstado } from "../../components/atoms/MensajeEstado/MensajeEstado";
import { Encabezado } from "../../components/molecules/Encabezado/Encabezado";
import { FiltroFechas } from "../../components/organisms/FiltroFechas/FiltroFechas";
import { GrillaEstadisticas } from "../../components/organisms/GrillaEstadisticas/GrillaEstadisticas";
import { PedidosPorEstado } from "../../components/organisms/PedidosPorEstado/PedidosPorEstado";
import { TablaMasVendidos } from "../../components/organisms/TablaMasVendidos/TablaMasVendidos";
import { TablaVentasPorDia } from "../../components/organisms/TablaVentasPorDia/TablaVentasPorDia";
import { PlantillaPrivada } from "../../components/templates/PlantillaPrivada/PlantillaPrivada";
import { useSesion } from "../../context/SesionContext";
import { useTituloPagina } from "../../hooks/useTituloPagina";
import { obtenerMensajeError } from "../../services/errores";
import { obtenerVentas } from "../../services/reporteService";
import { formatoDia, formatoDinero } from "../../utils/formato";
import { puedeGestionarPedidos } from "../../utils/roles";

export default function AdminReportes() {
  const { usuario, verificarSesion } = useSesion();
  const habilitado = puedeGestionarPedidos(usuario);
  // rango pedido a la API; vacío = los últimos 30 días. Cada filtro es un objeto nuevo,
  // así filtrar dos veces el mismo rango (o refrescar) vuelve a consultar
  const [filtro, setFiltro] = useState({ desde: "", hasta: "" });
  const [reporte, setReporte] = useState(null);
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(true);
  useTituloPagina("Reportes");

  // se aborta la consulta anterior si cambia el filtro o se sale de la página antes de que responda la API
  useEffect(() => {
    if (!habilitado) return;
    const peticion = new AbortController();
    obtenerVentas(filtro, peticion.signal)
      .then((datos) => {
        if (peticion.signal.aborted) return;
        setReporte(datos);
        setError("");
      })
      .catch((error) => {
        if (!peticion.signal.aborted) setError(obtenerMensajeError(error));
      })
      .finally(() => {
        if (!peticion.signal.aborted) setCargando(false);
      });
    return () => peticion.abort();
  }, [filtro, habilitado]);

  if (usuario && !habilitado) return <Navigate to="/" replace />;

  function filtrar(rango) {
    setCargando(true);
    setFiltro({ ...rango });
  }

  function refrescar() {
    verificarSesion();
    filtrar(filtro);
  }

  const estadisticas = reporte && [
    { titulo: "Ventas totales", valor: formatoDinero(reporte.resumen.totalVendido), icono: "bi bi-cash-stack", color: "text-success" },
    { titulo: "Pedidos", valor: reporte.resumen.pedidos, icono: "bi bi-receipt" },
    { titulo: "Ticket promedio", valor: formatoDinero(reporte.resumen.ticketPromedio), icono: "bi bi-graph-up" },
    { titulo: "Unidades vendidas", valor: reporte.resumen.unidadesVendidas, icono: "bi bi-box-seam" },
  ];

  return (
    <PlantillaPrivada>
      <Encabezado
        titulo="Reportes"
        subtitulo={reporte
          ? `Ventas del ${formatoDia(reporte.desde)} al ${formatoDia(reporte.hasta)}`
          : "Resumen de las ventas registradas en la tienda online"}
        onRefrescar={refrescar}
        refrescando={cargando}
      />
      {/* key: al llegar un reporte nuevo, los campos muestran el rango que usó la API */}
      <FiltroFechas
        key={reporte ? `${reporte.desde}|${reporte.hasta}` : "inicial"}
        desde={reporte?.desde}
        hasta={reporte?.hasta}
        cargando={cargando}
        onFiltrar={filtrar}
      />
      <MensajeEstado tipo="error" className="mb-3">{error}</MensajeEstado>
      {cargando && !reporte && <MensajeEstado tipo="neutro">Cargando reporte…</MensajeEstado>}
      {reporte && (
        <div aria-busy={cargando} className={cargando ? "opacity-50" : undefined}>
          <GrillaEstadisticas estadisticas={estadisticas} />
          <Row className="g-4 mb-4">
            <Col xs={12} lg={4}>
              <PedidosPorEstado porEstado={reporte.porEstado} />
            </Col>
            <Col xs={12} lg={8}>
              <TablaMasVendidos productos={reporte.masVendidos} mensajeVacio="No hay ventas en este período." />
            </Col>
          </Row>
          <TablaVentasPorDia dias={reporte.ventasPorDia} />
        </div>
      )}
    </PlantillaPrivada>
  );
}
