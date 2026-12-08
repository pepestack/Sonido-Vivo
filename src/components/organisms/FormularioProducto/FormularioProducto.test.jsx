import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { FormularioProducto } from './FormularioProducto'
import { categorias } from '../../../data/categorias'

describe('FormularioProducto', () => {
  // jsdom no tiene URL.createObjectURL, que el formulario usa para la vista previa de la imagen
  beforeEach(() => {
    URL.createObjectURL = vi.fn(() => 'blob:vista-previa')
  })

  it('exige marca y modelo y no guarda mientras falten', async () => {
    const user = userEvent.setup()
    const onEnviar = vi.fn()
    render(
      <FormularioProducto
        categorias={categorias}
        onEnviar={onEnviar}
        onCancelar={() => {}}
      />,
    )

    await user.type(screen.getByLabelText(/SKU/), 'GA999')
    await user.type(screen.getByLabelText(/Nombre de Producto/), 'Guitarra de prueba')
    await user.type(screen.getByLabelText(/^Precio \(Cifra\)/), '100000')
    await user.type(screen.getByLabelText(/^Stock\*?$/), '5')
    await user.selectOptions(screen.getByLabelText(/Categoría/), categorias[0].valor)
    await user.upload(screen.getByLabelText(/Subir Imagen/), new File([''], 'guitarra.jpg', { type: 'image/jpeg' }))
    await user.click(screen.getByRole('button', { name: /guardar producto/i }))

    expect(screen.getByText('La marca es requerida')).toBeInTheDocument()
    expect(screen.getByText('El modelo es requerido')).toBeInTheDocument()
    expect(onEnviar).not.toHaveBeenCalled()
  })
})
