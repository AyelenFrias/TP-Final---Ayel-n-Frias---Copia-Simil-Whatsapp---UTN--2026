import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { contactos } from '../../Data/contactos.js'
import './Principal.css'

export default function Principal() {
  const { contactoId } = useParams()
  const [ultimoContactoId, setUltimoContactoId] = useState(null)

  const contacto = contactos.find((persona) => String(persona.id) === contactoId)
  const rutaMensajes = ultimoContactoId
    ? `/chats/${ultimoContactoId}`
    : '/chats'

  return (
    <div className="principal">
      <header className="principal__barra">WhatsApp</header>

      <div className="principal__cuerpo">
        <nav className="principal__menu" aria-label="Menú de chats">
          <Link to="/chats" aria-label="Inicio" title="Inicio">⌂</Link>
          <Link to={rutaMensajes} aria-label="Mensajes" title="Mensajes">💬</Link>
          <Link
            className="principal__perfil"
            to="/chats/perfil"
            aria-label="Mi perfil"
            title="Mi perfil"
          >
            A
          </Link>
        </nav>

        <aside className="principal__contactos" aria-labelledby="titulo-chats">
          <h2 id="titulo-chats">Chats</h2>
          <ul>
            {contactos.map((persona) => (
              <li key={persona.id}>
                <Link
                  to={`/chats/${persona.id}`}
                  onClick={() => setUltimoContactoId(persona.id)}
                  aria-current={contacto?.id === persona.id ? 'page' : undefined}
                >
                  <span className="principal__avatar" aria-hidden="true">
                    {persona.name.charAt(0).toUpperCase()}
                  </span>
                  <span>{persona.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </aside>

        <main className="principal__panel">
          {contactoId === 'perfil' ? (
            <>
              <h1>Mi perfil</h1>
              <p>Ayelén</p>
              <p>ayelen@example.com</p>
            </>
          ) : contacto ? (
            <>
              <details key={contacto.id} className="principal__datos">
                <summary>{contacto.name}</summary>
                <p>Teléfono: {contacto.telefono}</p>
                <p>Correo: {contacto.email}</p>
              </details>
              <p>Todavía no hay mensajes en esta conversación.</p>
            </>
          ) : (
            <p className="principal__vacio">Aún no has seleccionado ningún chat.</p>
          )}
        </main>
      </div>
    </div>
  )
}