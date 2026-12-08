import { useEffect } from 'react'
import { Alert } from 'react-bootstrap'
import { MensajeEstado } from '../../atoms/MensajeEstado/MensajeEstado'
import { CamposUsuario } from '../CamposUsuario/CamposUsuario'
import { TarjetaAutenticacion } from '../../molecules/TarjetaAutenticacion/TarjetaAutenticacion'
import { useFormulario } from '../../../hooks/useFormulario'
import { usuarioVacio } from '../../../data/usuarios'
import { normalizarUsuario } from '../../../utils/formato'
import { sinErrores, validarUsuario } from '../../../utils/validaciones'

// Organismo: registro público. Tiene los mismos campos y reglas que crear un usuario en el admin,
// pero sin elegir rol (la página lo asigna). Avisa a la página con props.onEnviar cuando todo es válido.
// regiones y comunasDe(region) llegan por props. La respuesta de la API llega en props.error (mensaje general)
// y props.erroresServidor ({ campo: mensaje }); props.cargando desactiva el botón mientras responde.
// props.valoresIniciales (opcional) rellena campos, ej. nombre y correo de Google; props.aviso se muestra arriba
export function Register(props) {
  const formulario = useFormulario({ ...usuarioVacio, ...props.valoresIniciales })
  const setErrores = formulario.setErrores

  useEffect(() => {
    if (props.erroresServidor) setErrores((actuales) => ({ ...actuales, ...props.erroresServidor }))
  }, [props.erroresServidor, setErrores])

  function manejarEnvio(evento) {
    evento.preventDefault()
    const valores = formulario.valores
    const nuevos = validarUsuario(valores, { ocultarRol: true })
    formulario.setErrores(nuevos)
    if (sinErrores(nuevos)) {
      props.onEnviar(normalizarUsuario(valores))
    }
  }

  return (
    <TarjetaAutenticacion
      titulo="Regístrate"
      textoBoton="Registrarse"
      pregunta="¿Ya tienes una cuenta?"
      textoEnlace="Iniciar sesión"
      ruta="/login"
      onNavegar={props.onNavegar}
      onEnviar={manejarEnvio}
      cargando={props.cargando}
    >
      {props.aviso && (
        <Alert variant="info" className="small">
          {props.aviso}
        </Alert>
      )}
      <CamposUsuario
        formulario={formulario}
        regiones={props.regiones}
        comunasDe={props.comunasDe}
        ocultarRol
        compacto
      />
      <MensajeEstado tipo="error">{props.error}</MensajeEstado>
    </TarjetaAutenticacion>
  )
}
