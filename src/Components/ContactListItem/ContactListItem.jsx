import { Link } from 'react-router'
import Avatar from '../Avatar/Avatar.jsx'
import './ContactListItem.css'

export default function ContactListItem({
  contacto,
  ultimoMensaje,
  activo,
  search,
  onSeleccionar,
}) {
  return (
    <li>
      <Link
        to={{
          pathname: `/chats/${contacto.id}`,
          search,
        }}
        onClick={onSeleccionar}
        aria-current={activo ? 'page' : undefined}
      >
        <Avatar nombre={contacto.name} />

        <span className="principal__resumen">
          <span className="principal__resumen-fila">
            <strong>{contacto.name}</strong>

            {ultimoMensaje && (
              <time dateTime={ultimoMensaje.hora}>{ultimoMensaje.hora}</time>
            )}
          </span>

          <span className="principal__previa">
            {ultimoMensaje?.enviado && 'Tú: '}
            {ultimoMensaje?.texto ?? 'Sin mensajes'}
          </span>
        </span>
      </Link>
    </li>
  )
}
