import { Link } from 'react-router'
import Icon from '../Icon/Icon.jsx'
import './MainMenu.css'

export default function MainMenu({ rutaMensajes, usuario, onCerrarSesion }) {
  const inicial = usuario?.nombre?.trim().charAt(0).toUpperCase() || 'A'

  return (
    <nav className="principal__menu" aria-label="Menú de chats">
      <Link to="/chats" aria-label="Inicio" title="Inicio">
        <Icon name="home" />
      </Link>

      <Link to={rutaMensajes} aria-label="Mensajes" title="Mensajes">
        <Icon name="message" />
      </Link>

      <Link
        className="principal__perfil"
        to="/chats/perfil"
        aria-label="Mi perfil"
        title="Mi perfil"
      >
        {inicial}
      </Link>

      <button
        className="principal__salir"
        type="button"
        onClick={onCerrarSesion}
        aria-label="Cerrar sesión"
        title="Cerrar sesión"
      >
        <Icon name="logout" />
      </button>
    </nav>
  )
}
