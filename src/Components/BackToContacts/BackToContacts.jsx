import { Link } from 'react-router'
import Icon from '../Icon/Icon.jsx'
import './BackToContacts.css'

export default function BackToContacts({ search }) {
  return (
    <Link
      className="principal__volver"
      to={{ pathname: '/chats', search }}
    >
      <Icon name="arrow-left" />
      Volver a contactos
    </Link>
  )
}
