import { Form } from 'react-bootstrap'
import { MensajeEstado } from '../../atoms/MensajeEstado/MensajeEstado'
import { CampoFormulario } from '../../molecules/CampoFormulario/CampoFormulario'
import { TarjetaFormulario } from '../../molecules/TarjetaFormulario/TarjetaFormulario'
import { useFormulario } from '../../../hooks/useFormulario'
import { generarValor } from '../../../utils/formato'
import { LARGO_MAXIMO_CATEGORIA, validarCategoria } from '../../../utils/validaciones'

// Formulario compartido para crear y editar categorías.
// textoInicial: el nombre actual (al editar); error: mensaje de la API si no se pudo guardar
// valorEnUso(valor): indica si ese valor ya pertenece a otra categoría
// onEnviar(texto): recibe el nombre validado y sin espacios sobrantes
export function FormularioCategoria(props) {
  const formulario = useFormulario({ texto: props.textoInicial ?? '' })
  const texto = formulario.valores.texto

  function manejarEnvio(evento) {
    evento.preventDefault()
    const error = validarCategoria(texto, props.valorEnUso)
    formulario.setErrores({ texto: error })
    if (error !== '') return
    props.onEnviar(texto.trim())
  }

  return (
    <TarjetaFormulario
      titulo={props.titulo}
      textoGuardar="Guardar Categoría"
      onEnviar={manejarEnvio}
      onCancelar={props.onCancelar}
      cargando={props.cargando}
    >
      <CampoFormulario
        id="texto"
        etiqueta="Nombre de la categoría"
        placeholder="Ej: Instrumentos de viento"
        maxLength={LARGO_MAXIMO_CATEGORIA}
        requerido
        valor={texto}
        onChange={formulario.manejarCambio}
        error={formulario.errores.texto}
        className="mb-1"
      />
      <Form.Text className="d-block text-muted">
        Dirección en la tienda: /categoria/{generarValor(texto) || '...'}
        {props.textoInicial && ' (si cambias el nombre, los enlaces antiguos dejan de funcionar)'}
      </Form.Text>
      <MensajeEstado tipo="error">{props.error}</MensajeEstado>
    </TarjetaFormulario>
  )
}
