import { ListGroup } from 'react-bootstrap'
import { Texto } from '../../atoms/Texto/Texto'
import { InsigniaEstado } from '../InsigniaEstado/InsigniaEstado'
import { formatoFecha } from '../../../utils/formato'

// Línea de tiempo de un pedido: cada cambio de estado con su fecha, del más antiguo al más reciente.
// historial: [{ estado, fecha }] tal como lo entrega la API
export function HistorialEstados(props) {
  const historial = props.historial ?? []

  return (
    // lista con borde: cada estado queda delimitado, también cuando hay uno solo
    <ListGroup as="ol" className={props.className ?? ''}>
      {historial.map((cambio, indice) => (
        <ListGroup.Item
          as="li"
          key={`${cambio.estado}-${cambio.fecha}`}
          className="d-flex flex-wrap justify-content-between align-items-center gap-2"
          aria-current={indice === historial.length - 1 ? 'step' : undefined}
        >
          <InsigniaEstado estado={cambio.estado} className="px-3 py-2" />
          <Texto como="span" className="small text-muted">
            <time dateTime={cambio.fecha}>{formatoFecha(cambio.fecha)}</time>
          </Texto>
        </ListGroup.Item>
      ))}
    </ListGroup>
  )
}
