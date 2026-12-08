import { Precio } from '../../atoms/Precio/Precio'
import { formatoDia } from '../../../utils/formato'
import { TablaAdmin } from '../TablaAdmin/TablaAdmin'

const columnas = [
  { texto: 'Fecha', className: 'ps-4' },
  { texto: 'Pedidos', className: 'text-center' },
  { texto: 'Ventas', className: 'text-end pe-4' },
]

// dias: [{ fecha: 'AAAA-MM-DD', pedidos, total }] de la API; solo se listan los días con ventas,
// del más reciente al más antiguo
export function TablaVentasPorDia(props) {
  const conVentas = props.dias.filter((dia) => dia.pedidos > 0).reverse()

  return (
    <TablaAdmin
      titulo="Ventas por día"
      columnas={columnas}
      vacia={conVentas.length === 0}
      mensajeVacio="No hay ventas en este período."
      className="shadow-sm border-0"
    >
      {conVentas.map((dia) => (
        <tr key={dia.fecha}>
          <td className="ps-4">{formatoDia(dia.fecha)}</td>
          <td className="text-center">{dia.pedidos}</td>
          <td className="text-end pe-4"><Precio monto={dia.total} /></td>
        </tr>
      ))}
    </TablaAdmin>
  )
}
