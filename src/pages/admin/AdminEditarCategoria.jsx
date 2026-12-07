import { useState } from 'react'
import { Col, Row } from 'react-bootstrap'
import { useNavigate, useParams } from 'react-router-dom'
import { MensajeEstado } from '../../components/atoms/MensajeEstado/MensajeEstado'
import { AvisoVacio } from '../../components/molecules/AvisoVacio/AvisoVacio'
import { FormularioCategoria } from '../../components/organisms/FormularioCategoria/FormularioCategoria'
import { PlantillaPrivada } from '../../components/templates/PlantillaPrivada/PlantillaPrivada'
import { useCategorias } from '../../context/CategoriasContext'
import { useProductos } from '../../context/ProductosContext'
import { useTituloPagina } from '../../hooks/useTituloPagina'
import { obtenerErroresCampos, obtenerMensajeError } from '../../services/errores'

export default function AdminEditarCategoria() {
  const navigate = useNavigate()
  const params = useParams()
  const categoriasCtx = useCategorias()
  const productosCtx = useProductos()
  const [error, setError] = useState('')
  const [guardando, setGuardando] = useState(false)
  const categoria = categoriasCtx.obtenerCategoria(params.valor)
  useTituloPagina('Editar categoría')

  if (categoriasCtx.cargando) {
    return (
      <PlantillaPrivada>
        <MensajeEstado tipo="neutro">Cargando categoría...</MensajeEstado>
      </PlantillaPrivada>
    )
  }

  if (!categoria) {
    return (
      <PlantillaPrivada>
        <AvisoVacio
          titulo={categoriasCtx.error || 'Categoría no encontrada'}
          textoBoton="Volver a categorías"
          onAccion={() => navigate('/admin/categorias')}
        />
      </PlantillaPrivada>
    )
  }

  async function guardar(texto) {
    setGuardando(true)
    setError('')
    try {
      await categoriasCtx.actualizarCategoria(categoria.id, texto)
      // el valor sale del nombre: los productos se vuelven a pedir para que traigan el nuevo
      productosCtx.recargar()
      navigate('/admin/categorias')
    } catch (error) {
      setError(obtenerErroresCampos(error).nombre ?? obtenerMensajeError(error))
      setGuardando(false)
    }
  }

  return (
    <PlantillaPrivada>
      <Row className="justify-content-center">
        <Col xs={12} md={8} lg={6}>
          {/* key: si cambia la categoría, el formulario se vuelve a montar con su nombre */}
          <FormularioCategoria
            key={categoria.id}
            titulo="Editar categoría"
            textoInicial={categoria.texto}
            valorEnUso={(valor) => valor !== categoria.valor && Boolean(categoriasCtx.obtenerCategoria(valor))}
            onEnviar={guardar}
            onCancelar={() => navigate('/admin/categorias')}
            error={error}
            cargando={guardando}
          />
        </Col>
      </Row>
    </PlantillaPrivada>
  )
}
