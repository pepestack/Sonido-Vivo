import { Col, Row } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { MensajeEstado } from "../components/atoms/MensajeEstado/MensajeEstado";
import { AvisoVacio } from "../components/molecules/AvisoVacio/AvisoVacio";
import { PerfilUsuario } from "../components/organisms/PerfilUsuario/PerfilUsuario";
import { PlantillaPrivada } from "../components/templates/PlantillaPrivada/PlantillaPrivada";
import { PlantillaPublica } from "../components/templates/PlantillaPublica/PlantillaPublica";
import { useSesion } from "../context/SesionContext";
import { useTituloPagina } from "../hooks/useTituloPagina";
import { usePerfil } from "../hooks/useUsuario";

// Perfil propio, para cualquier rol: en la tienda (/perfil) o en el panel (/admin/perfil, con panel).
// Los datos vienen de GET /usuarios/me, que no exige ser Administrador
export default function PerfilPage(props) {
  const navigate = useNavigate();
  const sesion = useSesion();
  const consulta = usePerfil(sesion.usuario?.id);
  const Plantilla = props.panel ? PlantillaPrivada : PlantillaPublica;
  const base = props.panel ? "/admin" : "";
  useTituloPagina("Mi perfil");

  if (!sesion.usuario) {
    return (
      <Plantilla>
        <AvisoVacio
          titulo="Inicia sesión para ver tu perfil"
          textoBoton="Iniciar sesión"
          onAccion={() => navigate("/login", { state: { desde: `${base}/perfil` } })}
        />
      </Plantilla>
    );
  }

  return (
    <Plantilla>
      {consulta.cargando ? (
        <MensajeEstado tipo="neutro">Cargando perfil…</MensajeEstado>
      ) : consulta.usuario ? (
        <Row className="justify-content-center">
          <Col xs={12} md={8} lg={6}>
            {/* sin onEliminar: desde el perfil propio no se puede desactivar la cuenta */}
            <PerfilUsuario
              titulo="Mi perfil"
              perfilPropio
              usuario={consulta.usuario}
              onVolver={() => navigate(props.panel ? "/admin" : "/")}
              onEditar={() => navigate(`${base}/perfil/editar`)}
            />
          </Col>
        </Row>
      ) : (
        <MensajeEstado tipo="error">{consulta.error || "No se pudo cargar tu perfil."}</MensajeEstado>
      )}
    </Plantilla>
  );
}
