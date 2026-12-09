import Icon from '../Icon/Icon.jsx'
import './MessageItem.css'

export default function MessageItem({ mensaje }) {
  return (
    <li className={mensaje.enviado ? 'chat__mensaje--enviado' : ''}>
      <p>{mensaje.texto}</p>

      <div className="chat__meta">
        <time dateTime={mensaje.hora}>{mensaje.hora}</time>

        {mensaje.enviado && (
          <span className="chat__visto" role="img" aria-label="Visto">
            <Icon name="check-double" size={16} />
          </span>
        )}
      </div>
    </li>
  )
}
