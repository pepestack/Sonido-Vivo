import { useState } from "react";
import { Col, Row } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { MensajeEstado } from "../components/atoms/MensajeEstado/MensajeEstado";
import { AvisoVacio } from "../components/molecules/AvisoVacio/AvisoVacio";
import { FormularioUsuario } from "../components/organisms/FormularioUsuario/FormularioUsuario";
import { PlantillaPrivada } from "../components/templates/PlantillaPrivada/PlantillaPrivada";
import { PlantillaPublica } from "../components/templates/PlantillaPublica/PlantillaPublica";
import { useSesion } from "../context/SesionContext";
import { comunasDe, regiones } from "../data/ubicaciones";
import { perfilRequestDto } from "../dto/usuario.dto";
import { useTituloPagina } from "../hooks/useTituloPagina";
import { usePerfil } from "../hooks/useUsuario";
import { obtenerErroresCampos, obtenerMensajeError } from "../services/errores";
import { actualizarPerfil } from "../services/usuarioService";

// Edición del perfil propio (PUT /usuarios/me). No muestra el rol, el RUN ni la contraseña:
// la API no deja cambiarlos desde aquí. panel: se muestra dentro del panel de administración
export default function EditarPerfilPage(props) {
  const navigate = useNavigate();
  const sesion = useSesion();
  const consulta = usePerfil(sesion.usuario?.id);
  const [error, setError] = useState("");
  const [erroresServidor, setErroresServidor] = useState(null);
  const [guardando, setGuardando] = useState(false);
  const Plantilla = props.panel ? PlantillaPrivada : PlantillaPublica;
  const rutaPerfil = props.panel ? "/admin/perfil" : "/perfil";
  useTituloPagina("Editar mi perfil");

  if (!sesion.usuario) {
    return (
      <Plantilla>
        <AvisoVacio
          titulo="Inicia sesión para editar tu perfil"
          textoBoton="Iniciar sesión"
          onAccion={() => navigate("/login", { state: { desde: `${rutaPerfil}/editar` } })}
        />
      </Plantilla>
    );
  }

  async function guardar(cambios) {
    setGuardando(true);
    setError("");
    setErroresServidor(null);
    try {
      const actualizado = await actualizarPerfil(perfilRequestDto(cambios));
      sesion.actualizarDatosSesion(actualizado);
      navigate(rutaPerfil);
    } catch (error) {
      setError(obtenerMensajeError(error));
      setErroresServidor(obtenerErroresCampos(error));
      setGuardando(false);
    }
  }

  return (
    <Plantilla>
      {consulta.cargando ? (
        <MensajeEstado tipo="neutro">Cargando perfil…</MensajeEstado>
      ) : consulta.usuario ? (
        <Row className="justify-content-center">
          <Col xs={12} lg={8}>
            {/* key: si cambia la cuenta, el formulario se vuelve a montar con sus datos */}
            <FormularioUsuario
              key={consulta.usuario.id}
              titulo="Editar mi perfil"
              textoGuardar="Guardar cambios"
              regiones={regiones}
              comunasDe={comunasDe}
              ocultarRol
              valoresIniciales={consulta.usuario}
              onEnviar={guardar}
              onCancelar={() => navigate(rutaPerfil)}
              error={error}
              erroresServidor={erroresServidor}
              cargando={guardando}
            />
          </Col>
        </Row>
      ) : (
        <MensajeEstado tipo="error">{consulta.error || "No se pudo cargar tu perfil."}</MensajeEstado>
      )}
    </Plantilla>
  );
}
