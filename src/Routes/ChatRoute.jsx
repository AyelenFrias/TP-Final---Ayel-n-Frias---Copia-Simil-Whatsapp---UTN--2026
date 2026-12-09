import { useParams } from 'react-router'
import Chat from '../Components/Chat/Chat.jsx'
import { contactos } from '../Data/contactos.js'
import NotFoundScreen from '../Screens/NotFoundScreen/NotFoundScreen.jsx'

export default function ChatRoute() {
  const { contactoId } = useParams()
  const contacto = contactos.find((persona) => String(persona.id) === contactoId)

  if (!contacto) {
    return <NotFoundScreen />
  }

  return <Chat key={contacto.id} contacto={contacto} />
}
