import MessageItem from '../MessageItem/MessageItem.jsx'
import './MessageList.css'

export default function MessageList({ mensajes, filtro }) {
  if (mensajes.length === 0) {
    return (
      <p className="chat__vacio" role="status">
        {filtro ? 'No se encontraron mensajes.' : 'Todavía no hay mensajes.'}
      </p>
    )
  }

  return (
    <ul className="chat__mensajes">
      {mensajes.map((mensaje) => (
        <MessageItem key={mensaje.id} mensaje={mensaje} />
      ))}
    </ul>
  )
}
