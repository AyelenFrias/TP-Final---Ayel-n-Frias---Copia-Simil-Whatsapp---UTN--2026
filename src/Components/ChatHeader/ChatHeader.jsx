import Avatar from '../Avatar/Avatar.jsx'
import Icon from '../Icon/Icon.jsx'
import './ChatHeader.css'

export default function ChatHeader({
  contacto,
  enLinea,
  ultimaConexion,
  mostrarFicha,
  mostrarBuscador,
  onToggleFicha,
  onToggleBuscador,
}) {
  return (
    <header className="chat__encabezado">
      <button
        className="chat__contacto"
        type="button"
        aria-expanded={mostrarFicha}
        onClick={onToggleFicha}
      >
        <Avatar nombre={contacto.name} />

        <span>
          <strong>{contacto.name}</strong>
          <small>
            {enLinea && 'En línea · '}
            Última conexión a las {ultimaConexion}
          </small>
        </span>
      </button>

      <button
        className="chat__icono"
        type="button"
        aria-label="Buscar en la conversación"
        title="Buscar en la conversación"
        aria-expanded={mostrarBuscador}
        onClick={onToggleBuscador}
      >
        <Icon name="search" />
      </button>
    </header>
  )
}
