import { useEffect, useRef } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { AvisoResultado } from "../components/organisms/AvisoResultado/AvisoResultado";
import { PlantillaPublica } from "../components/templates/PlantillaPublica/PlantillaPublica";
import { useCarrito } from "../context/CarritoContext";
import { useSesion } from "../context/SesionContext";
import { useTituloPagina } from "../hooks/useTituloPagina";
import { numeroPedido } from "../utils/formato";

// La API llega aquí después de confirmar el pago con Transbank:
// /pago/resultado?pedido=<id>&estado=aprobado|rechazado|pendiente
const RESULTADOS = {
  aprobado: {
    icono: "bi bi-check-circle-fill",
    color: "text-success",
    titulo: "¡Pago aprobado!",
    texto: "Webpay aprobó tu pago y tu pedido quedó en preparación.",
  },
  rechazado: {
    icono: "bi bi-x-circle-fill",
    color: "text-danger",
    titulo: "Pago rechazado",
    texto: "El pago no se completó, así que el pedido se anuló y no se hizo ningún cargo.",
  },
  pendiente: {
    icono: "bi bi-hourglass-split",
    color: "text-warning",
    titulo: "Pago pendiente",
    texto: "No pudimos confirmar el pago con Webpay. El pedido no se despachará hasta que el pago esté aprobado.",
  },
};

export default function PagoResultadoPage() {
  const navigate = useNavigate();
  const [parametros] = useSearchParams();
  const { usuario } = useSesion();
  const { vaciarCarrito } = useCarrito();
  const estado = RESULTADOS[parametros.get("estado")] ? parametros.get("estado") : "pendiente";
  const pedidoId = Number(parametros.get("pedido")) || null;
  const resultado = RESULTADOS[estado];
  useTituloPagina(resultado.titulo);

  // el carrito se conservó mientras se pagaba: con el pago aprobado ya no hace falta.
  // vaciado: una sola vez (vaciarCarrito cambia en cada render y no puede ser dependencia)
  const vaciado = useRef(false);
  useEffect(() => {
    if (estado !== "aprobado" || vaciado.current) return;
    vaciado.current = true;
    vaciarCarrito();
  });

  const verPedido = estado !== "rechazado" && usuario && pedidoId;

  return (
    <PlantillaPublica>
      <AvisoResultado
        icono={resultado.icono}
        colorIcono={resultado.color}
        titulo={resultado.titulo}
        texto={resultado.texto}
        detalle={pedidoId ? `Pedido ${numeroPedido(pedidoId)}` : undefined}
        textoSecundario={estado === "rechazado" ? "Volver al carrito" : "Seguir comprando"}
        onSecundario={() => navigate(estado === "rechazado" ? "/carrito" : "/catalogo")}
        textoBoton={verPedido ? "Ver mi pedido" : "Ir al inicio"}
        onAccion={() => navigate(verPedido ? `/mis-pedidos/${pedidoId}` : "/")}
      />
    </PlantillaPublica>
  );
}
