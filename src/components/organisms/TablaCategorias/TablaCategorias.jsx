import { FilaCategoriaAdmin } from '../../molecules/FilaCategoriaAdmin/FilaCategoriaAdmin'
import { TablaAdmin } from '../TablaAdmin/TablaAdmin'

const columnas = [
  { texto: 'Nombre', className: 'ps-4' },
  { texto: 'Dirección' },
  { texto: 'Productos' },
  { texto: 'Acciones', className: 'text-end pe-4' },
]

// categorias: [{ id, valor, texto, cantidad }]; onEditar y onEliminar reciben la categoría completa.
// sin onEliminar no se muestra ese botón (solo el Administrador elimina)
export function TablaCategorias(props) {
  return (
    <TablaAdmin columnas={columnas} vacia={props.categorias.length === 0} mensajeVacio="No hay categorías registradas.">
      {props.categorias.map((categoria) => (
        <FilaCategoriaAdmin
          key={categoria.id}
          categoria={categoria}
          onEditar={props.onEditar}
          onEliminar={props.onEliminar}
        />
      ))}
    </TablaAdmin>
  )
}
