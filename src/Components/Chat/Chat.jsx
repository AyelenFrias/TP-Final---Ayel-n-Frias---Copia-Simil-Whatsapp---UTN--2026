import { useEffect, useRef, useState } from 'react'
import { useChats } from '../../Context/chatContext.js'
import ChatHeader from '../ChatHeader/ChatHeader.jsx'
import ContactInfo from '../ContactInfo/ContactInfo.jsx'
import FormularioMensaje from '../FormularioMensaje/FormularioMensaje.jsx'
import MessageList from '../MessageList/MessageList.jsx'
import SearchField from '../SearchField/SearchField.jsx'
import './Chat.css'

export default function Chat({ contacto }) {
  const [mostrarFicha, setMostrarFicha] = useState(false)
  const [mostrarBuscador, setMostrarBuscador] = useState(false)
  const [busqueda, setBusqueda] = useState('')
  const [borrador, setBorrador] = useState('')
  const { mensajes, enviarMensaje } = useChats()
  const listaMensajesRef = useRef(null)

  const enLinea = contacto.id % 2 === 1
  const ultimaConexion = `16:${String(contacto.id).padStart(2, '0')}`

  const filtro = busqueda.trim().toLocaleLowerCase('es')
  const mensajesVisibles = mensajes.filter(
    (mensaje) =>
      mensaje.contactoId === contacto.id &&
      mensaje.texto.toLocaleLowerCase('es').includes(filtro)
  )
  const ultimoMensajeVisible = mensajesVisibles.at(-1)

  useEffect(() => {
    const lista = listaMensajesRef.current

    if (lista && !filtro) {
      lista.scrollTop = lista.scrollHeight
    }
  }, [ultimoMensajeVisible, filtro, mostrarFicha])

  function alternarBuscador() {
    if (mostrarBuscador) {
      setBusqueda('')
    }

    setMostrarBuscador(!mostrarBuscador)
  }

  function handleEnviar(event) {
    event.preventDefault()

    if (!borrador.trim()) return

    enviarMensaje(contacto.id, borrador)
    setBorrador('')
    setBusqueda('')
    setMostrarBuscador(false)
  }

  return (
    <div className={mostrarFicha ? 'chat chat--ficha-abierta' : 'chat'}>
      <section
        className="chat__conversacion"
        aria-label={`Chat con ${contacto.name}`}
      >
        <ChatHeader
          contacto={contacto}
          enLinea={enLinea}
          ultimaConexion={ultimaConexion}
          mostrarFicha={mostrarFicha}
          mostrarBuscador={mostrarBuscador}
          onToggleFicha={() => setMostrarFicha(!mostrarFicha)}
          onToggleBuscador={alternarBuscador}
        />

        {mostrarBuscador && (
          <SearchField
            className="chat__buscador"
            id="buscar-mensajes"
            label="Buscar en esta conversación"
            placeholder="Escribí una palabra"
            value={busqueda}
            onChange={(event) => setBusqueda(event.target.value)}
            autoFocus
          />
        )}

        <div className="chat__historial" ref={listaMensajesRef}>
          <MessageList mensajes={mensajesVisibles} filtro={filtro} />
        </div>

        <FormularioMensaje
          valor={borrador}
          onChange={(event) => setBorrador(event.target.value)}
          onSubmit={handleEnviar}
        />
      </section>

      {mostrarFicha && (
        <ContactInfo
          contacto={contacto}
          onCerrar={() => setMostrarFicha(false)}
        />
      )}
    </div>
  )
}
