import { useRef, useState } from "react";
import { Col, Row } from "react-bootstrap";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { MensajeEstado } from "../../components/atoms/MensajeEstado/MensajeEstado";
import { ModalConfirmacion } from "../../components/molecules/ModalConfirmacion/ModalConfirmacion";
import { DetallePedido } from "../../components/organisms/DetallePedido/DetallePedido";
import { GestionPedido } from "../../components/organisms/GestionPedido/GestionPedido";
import { PlantillaPrivada } from "../../components/templates/PlantillaPrivada/PlantillaPrivada";
import { usePedidos } from "../../context/PedidosContext";
import { useProductos } from "../../context/ProductosContext";
import { useSesion } from "../../context/SesionContext";
import { useDetallePedido } from "../../hooks/useDetallePedido";
import { useTituloPagina } from "../../hooks/useTituloPagina";
import { actualizarEstado, cancelarPedido, mensajeErrorPedido, obtenerPedido } from "../../services/pedidoService";
import { esAdministrador, puedeGestionarPedidos } from "../../utils/roles";

// textos del modal según la acción: cada cambio de estado es definitivo, por eso se confirma antes
const CONFIRMACIONES = {
  cancelar: {
    titulo: "Cancelar pedido",
    mensaje: "¿Quieres cancelar este pedido? El stock de sus productos vuelve al inventario.",
    textoConfirmar: "Sí, cancelar pedido",
    variante: "danger",
  },
  Despachado: {
    titulo: "Marcar como despachado",
    mensaje: "¿Confirmas que este pedido fue despachado? Se generará su número de seguimiento y el cliente verá el cambio. Esta acción no se puede deshacer.",
    textoConfirmar: "Marcar como despachado",
    variante: "success",
  },
  Entregado: {
    titulo: "Marcar como entregado",
    mensaje: "¿Confirmas que el cliente recibió este pedido? El pedido quedará finalizado y ya no se podrá cambiar su estado.",
    textoConfirmar: "Marcar como entregado",
    variante: "success",
  },
};

export default function AdminVerPedido() {
  const { id } = useParams();
  return <VistaPedido key={id} id={id} />;
}

function VistaPedido(props) {
  const navigate = useNavigate();
  const { usuario } = useSesion();
  const { actualizarListado } = usePedidos();
  const { recargar } = useProductos();
  const { pedido, cargando, error, guardarPedido } = useDetallePedido(props.id, true);
  const [guardando, setGuardando] = useState(false);
  const [confirmando, setConfirmando] = useState(false);
  // acción que espera confirmación (clave de CONFIRMACIONES); se conserva al cerrar el modal para que el texto no cambie durante la animación
  const [porConfirmar, setPorConfirmar] = useState("cancelar");
  const [errorAccion, setErrorAccion] = useState("");
  const enCurso = useRef(false);
  useTituloPagina("Comprobante del pedido");

  if (usuario && !puedeGestionarPedidos(usuario)) return <Navigate to="/" replace />;

  async function gestionar(estado) {
    if (enCurso.current) return;
    enCurso.current = true;
    setGuardando(true);
    setConfirmando(false);
    setErrorAccion("");

    try {
      if (estado) {
        guardarPedido(await actualizarEstado(pedido.id, estado));
        actualizarListado();
      } else {
        await cancelarPedido(pedido.id);
        guardarPedido({ ...pedido, estado: "Cancelado" });
        actualizarListado();
        void recargar();
        // el DELETE responde sin cuerpo: se vuelve a pedir para que el historial muestre la cancelación
        try {
          guardarPedido(await obtenerPedido(pedido.id));
        } catch {
          // queda el estado "Cancelado" puesto arriba; el historial se completa al recargar
        }
      }
    } catch (error) {
      setErrorAccion(mensajeErrorPedido(error));
      if (error.response?.status === 409) {
        actualizarListado();
        try {
          guardarPedido(await obtenerPedido(pedido.id));
        } catch {
          // Se conserva el mensaje de la operación que provocó el conflicto.
        }
      }
    } finally {
      enCurso.current = false;
      setGuardando(false);
    }
  }

  function pedirConfirmacion(accion) {
    setPorConfirmar(accion);
    setConfirmando(true);
  }

  if (!pedido) {
    return (
      <PlantillaPrivada>
        <MensajeEstado tipo={error ? "error" : "neutro"}>
          {cargando ? "Cargando pedido…" : error}
        </MensajeEstado>
      </PlantillaPrivada>
    );
  }

  // misma regla que la API: un despacho pasa por Despachado antes de Entregado; un retiro se entrega directo
  const finalizado = ["Entregado", "Cancelado"].includes(pedido.estado);
  const faltaDespachar = pedido.entrega?.tipo !== "retiro" && pedido.estado !== "Despachado";
  const opcionesEstado = finalizado ? [] : [faltaDespachar ? "Despachado" : "Entregado"];
  const puedeCancelar = esAdministrador(usuario) && pedido.estado === "En preparación";

  return (
    <PlantillaPrivada>
      <Row className="g-4">
        <Col xs={12} xl={8}>
          <DetallePedido pedido={pedido} nivelTitulo={1} />
        </Col>
        <Col xs={12} xl={4} className="d-print-none">
          <GestionPedido
            estado={pedido.estado}
            opcionesEstado={[pedido.estado, ...opcionesEstado].map((estado) => ({ valor: estado, texto: estado }))}
            onCambiarEstado={opcionesEstado.length ? pedirConfirmacion : undefined}
            onCancelarPedido={puedeCancelar ? () => pedirConfirmacion("cancelar") : undefined}
            guardando={guardando}
            error={errorAccion}
            onVerCliente={esAdministrador(usuario) && pedido.usuarioId
              ? () => navigate(`/admin/usuarios/${pedido.usuarioId}`)
              : undefined}
            onImprimir={() => window.print()}
            onVolver={() => navigate("/admin/pedidos")}
          />
        </Col>
      </Row>
      <ModalConfirmacion
        visible={confirmando}
        {...CONFIRMACIONES[porConfirmar]}
        textoCancelar="Volver"
        onConfirmar={() => gestionar(porConfirmar === "cancelar" ? undefined : porConfirmar)}
        onCancelar={() => setConfirmando(false)}
      />
    </PlantillaPrivada>
  );
}
