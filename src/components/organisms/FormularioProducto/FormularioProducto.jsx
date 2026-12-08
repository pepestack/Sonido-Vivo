import { useEffect, useState } from 'react'
import { Form } from 'react-bootstrap'
import { Imagen } from '../../atoms/Imagen/Imagen'
import { MensajeEstado } from '../../atoms/MensajeEstado/MensajeEstado'
import { CampoFormulario } from '../../molecules/CampoFormulario/CampoFormulario'
import { TarjetaFormulario } from '../../molecules/TarjetaFormulario/TarjetaFormulario'
import { useFormulario } from '../../../hooks/useFormulario'
import {
  sinErrores,
  validarLargoMaximo,
  validarObligatorio,
  validarPrecio,
  validarPrecioPromocional,
  validarSku,
  validarStock,
  validarStockCritico,
} from '../../../utils/validaciones'

// mismo valor por defecto que usa la API cuando no se indica el stock crítico
const STOCK_CRITICO_DEFECTO = 3

const productoVacio = {
  id: '',
  nombre: '',
  marca: '',
  modelo: '',
  descripcion: '',
  precio: '',
  precioPromocional: '',
  stock: '',
  stockCritico: '',
  categoria: '',
  imagen: null,
  galeria: [],
}

// La API usa null para "sin promoción"; el input controlado necesita ''
function valoresDelFormulario(producto) {
  if (!producto) return productoVacio
  return { ...producto, precioPromocional: producto.precioPromocional ?? '' }
}

// Formulario compartido para crear y editar productos.
// skuEnUso(sku): indica si el SKU ya pertenece a otro producto
// onEnviar(producto): recibe el producto validado y con los números convertidos
export function FormularioProducto(props) {
  const formulario = useFormulario(valoresDelFormulario(props.valoresIniciales))
  const valores = formulario.valores
  const errores = formulario.errores
  const setErrores = formulario.setErrores

  useEffect(() => {
    if (props.erroresServidor) setErrores((actuales) => ({ ...actuales, ...props.erroresServidor }))
  }, [props.erroresServidor, setErrores])

  // vista previa del archivo elegido; solo vive mientras se edita, no se guarda
  const [vistaPrevia, setVistaPrevia] = useState(null)

  useEffect(() => {
    return () => {
      if (vistaPrevia) URL.revokeObjectURL(vistaPrevia)
    }
  }, [vistaPrevia])

  // Simula una subida: el producto guarda solo la ruta, y el archivo debe
  // estar en public/images/productos para que se vea en la tienda
  function manejarImagen(evento) {
    const archivo = evento.target.files[0]
    if (!archivo) return
    setVistaPrevia(URL.createObjectURL(archivo))
    formulario.setValores((actuales) => ({ ...actuales, imagen: `/images/productos/${archivo.name}` }))
  }

  function manejarEnvio(evento) {
    evento.preventDefault()
    const nuevos = {
      id: validarSku(valores.id, props.skuEnUso),
      nombre: validarObligatorio(valores.nombre, 'El nombre es requerido') || validarLargoMaximo(valores.nombre, 100),
      marca: validarObligatorio(valores.marca, 'La marca es requerida') || validarLargoMaximo(valores.marca, 50),
      modelo: validarObligatorio(valores.modelo, 'El modelo es requerido') || validarLargoMaximo(valores.modelo, 50),
      descripcion: validarLargoMaximo(valores.descripcion, 500),
      precio: validarPrecio(valores.precio),
      precioPromocional: validarPrecioPromocional(valores.precioPromocional, valores.precio),
      stock: validarStock(valores.stock),
      stockCritico: validarStockCritico(valores.stockCritico),
      categoria: validarObligatorio(valores.categoria, 'Selecciona una categoría'),
    }
    formulario.setErrores(nuevos)
    if (!sinErrores(nuevos)) return

    props.onEnviar({
      ...valores,
      id: valores.id.trim(),
      nombre: valores.nombre.trim(),
      precio: Number(valores.precio),
      precioPromocional: valores.precioPromocional === '' ? null : Number(valores.precioPromocional),
      stock: Number(valores.stock),
      stockCritico: valores.stockCritico === '' ? STOCK_CRITICO_DEFECTO : Number(valores.stockCritico),
    })
  }

  return (
    <TarjetaFormulario
      titulo={props.titulo}
      textoGuardar="Guardar Producto"
      textoCancelar={props.textoCancelar}
      onEnviar={manejarEnvio}
      onCancelar={props.onCancelar}
      cargando={props.cargando}
    >
      <CampoFormulario
        id="id"
        etiqueta="Código de producto (SKU)"
        placeholder="Formato: AB000"
        requerido
        valor={valores.id}
        onChange={formulario.manejarCambio}
        error={errores.id}
      />
      <CampoFormulario
        id="nombre"
        etiqueta="Nombre de Producto"
        placeholder="Ej: Micrófono tipo"
        requerido
        valor={valores.nombre}
        onChange={formulario.manejarCambio}
        error={errores.nombre}
      />
      <CampoFormulario
        id="marca"
        etiqueta="Marca"
        placeholder="Ej: Squier"
        requerido
        valor={valores.marca}
        onChange={formulario.manejarCambio}
        error={errores.marca}
      />
      <CampoFormulario
        id="modelo"
        etiqueta="Modelo"
        placeholder="Ej: Affinity PJ"
        requerido
        valor={valores.modelo}
        onChange={formulario.manejarCambio}
        error={errores.modelo}
      />
      <CampoFormulario
        id="descripcion"
        etiqueta="Descripción de Producto"
        tipo="textarea"
        filas={2}
        placeholder="Escriba la descripción aquí"
        valor={valores.descripcion}
        onChange={formulario.manejarCambio}
        error={errores.descripcion}
      />
      <CampoFormulario
        id="precio"
        etiqueta="Precio (Cifra)"
        tipo="number"
        placeholder="Escriba cifra sin puntos ni signo $"
        requerido
        valor={valores.precio}
        onChange={formulario.manejarCambio}
        error={errores.precio}
      />
      <CampoFormulario
        id="precioPromocional"
        etiqueta="Precio promocional (opcional)"
        tipo="number"
        placeholder="Menor que el precio; vacío = sin promoción"
        valor={valores.precioPromocional}
        onChange={formulario.manejarCambio}
        error={errores.precioPromocional}
      />
      <CampoFormulario
        id="stock"
        etiqueta="Stock"
        tipo="number"
        placeholder="Mínimo 0, sin máximo"
        requerido
        valor={valores.stock}
        onChange={formulario.manejarCambio}
        error={errores.stock}
      />
      <CampoFormulario
        id="stockCritico"
        etiqueta="Stock Crítico"
        tipo="number"
        placeholder={`Si lo dejas vacío: ${STOCK_CRITICO_DEFECTO}`}
        valor={valores.stockCritico}
        onChange={formulario.manejarCambio}
        error={errores.stockCritico}
      />
      <CampoFormulario
        id="categoria"
        etiqueta="Categoría"
        tipo="select"
        placeholder="Selecciona la categoría"
        requerido
        opciones={props.categorias}
        valor={valores.categoria}
        onChange={formulario.manejarCambio}
        error={errores.categoria}
      />
      <CampoFormulario
        id="imagen"
        etiqueta="Subir Imagen del Producto"
        tipo="file"
        accept="image/*"
        onChange={manejarImagen}
        className="mb-1"
      />
      <Form.Text className="d-block text-muted">
        La imagen debe estar en public/images/productos
      </Form.Text>
      {(vistaPrevia || valores.imagen) && (
        <div className="mt-3 text-center">
          <Imagen src={vistaPrevia ?? valores.imagen} alt="Vista previa" className="img-thumbnail producto-img object-fit-cover" />
        </div>
      )}
      <MensajeEstado tipo="error">{props.error}</MensajeEstado>
    </TarjetaFormulario>
  )
}
