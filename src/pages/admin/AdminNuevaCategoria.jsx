import { useState } from 'react'
import { Col, Row } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'
import { FormularioCategoria } from '../../components/organisms/FormularioCategoria/FormularioCategoria'
import { LayoutPrivado } from '../../layouts/LayoutPrivado'
import { useCategorias } from '../../context/CategoriasContext'
import { useTituloPagina } from '../../hooks/useTituloPagina'
import { obtenerErroresCampos, obtenerMensajeError } from '../../services/errores'

export default function AdminNuevaCategoria() {
  const navigate = useNavigate()
  const categoriasCtx = useCategorias()
  const [error, setError] = useState('')
  const [guardando, setGuardando] = useState(false)
  useTituloPagina('Nueva categoría')

  async function guardar(texto) {
    setGuardando(true)
    setError('')
    try {
      await categoriasCtx.agregarCategoria(texto)
      navigate('/admin/categorias')
    } catch (error) {
      setError(obtenerErroresCampos(error).nombre ?? obtenerMensajeError(error))
      setGuardando(false)
    }
  }

  return (
    <LayoutPrivado>
      <Row className="justify-content-center">
        <Col xs={12} md={8} lg={6}>
          <FormularioCategoria
            titulo="Registrar nueva categoría"
            valorEnUso={(valor) => Boolean(categoriasCtx.obtenerCategoria(valor))}
            onEnviar={guardar}
            onCancelar={() => navigate('/admin/categorias')}
            error={error}
            cargando={guardando}
          />
        </Col>
      </Row>
    </LayoutPrivado>
  )
}
