import { useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router'
import Chat from '../../Components/Chat/Chat.jsx'
import { useChats } from '../../Context/ChatContext.jsx'
import { contactos } from '../../Data/contactos.js'
import './Principal.css'
import NotFoundScreen from '../NotFoundScreen/NotFoundScreen.jsx'

export default function Principal() {
  const { contactoId } = useParams()
  const [searchParams, setSearchParams] = useSearchParams()
  const [ultimoContactoId, setUltimoContactoId] = useState(null)
  const { mensajes } = useChats()

  const busqueda = searchParams.get('buscar') ?? ''
  const filtro = busqueda.trim().toLocaleLowerCase('es')

  const contacto = contactos.find((persona) => String(persona.id) === contactoId)
 const mostrarPanelMovil = Boolean(contactoId)
  const rutaMensajes = ultimoContactoId
    ? `/chats/${ultimoContactoId}`
    : '/chats'

  const ultimosMensajes = new Map()

  mensajes.forEach((mensaje, posicion) => {
    ultimosMensajes.set(mensaje.contactoId, { mensaje, posicion })
  })

  const contactosFiltrados = contactos
    .filter((persona) => persona.name.toLocaleLowerCase('es').includes(filtro))
    .sort((primera, segunda) => {
      const posicionPrimera = ultimosMensajes.get(primera.id)?.posicion ?? -1
      const posicionSegunda = ultimosMensajes.get(segunda.id)?.posicion ?? -1

      return posicionSegunda - posicionPrimera
    })

  function handleBuscar(event) {
    const texto = event.target.value
    const nuevosParams = new URLSearchParams(searchParams)

    if (texto) {
      nuevosParams.set('buscar', texto)
    } else {
      nuevosParams.delete('buscar')
    }

    setSearchParams(nuevosParams, { replace: true })
  }

  return (
    <div className="principal">
      <header className="principal__barra">WhatsApp</header>

      <div 
        className={
            mostrarPanelMovil
            ? 'principal__cuerpo principal__cuerpo--panel-abierto'
            : 'principal__cuerpo'
  }
>
        <nav className="principal__menu" aria-label="Menú de chats">
          <Link to="/chats" aria-label="Inicio" title="Inicio">
            ⌂
          </Link>

          <Link to={rutaMensajes} aria-label="Mensajes" title="Mensajes">
            💬
          </Link>

          <Link
            className="principal__perfil"
            to="/chats/perfil"
            aria-label="Mi perfil"
            title="Mi perfil"
          >
            A
          </Link>

          <Link to="/" aria-label="Cerrar sesión" title="Cerrar sesión">
            <span aria-hidden="true">⎋</span>
          </Link>
        </nav>

        <aside className="principal__contactos" aria-labelledby="titulo-chats">
          <h2 id="titulo-chats">Chats</h2>

          <div className="principal__buscador">
            <label htmlFor="buscar-contactos">Buscar contacto</label>
            <input
              id="buscar-contactos"
              type="search"
              placeholder="Escribí una letra o un nombre"
              value={busqueda}
              onChange={handleBuscar}
            />
          </div>

          <ul>
            {contactosFiltrados.map((persona) => {
              const ultimoMensaje = ultimosMensajes.get(persona.id)?.mensaje

              return (
                <li key={persona.id}>
                  <Link
                    to={{
                      pathname: `/chats/${persona.id}`,
                      search: searchParams.toString(),
                    }}
                    onClick={() => setUltimoContactoId(persona.id)}
                    aria-current={contacto?.id === persona.id ? 'page' : undefined}
                  >
                    <span className="principal__avatar" aria-hidden="true">
                      {persona.name.charAt(0).toUpperCase()}
                    </span>

                    <span className="principal__resumen">
                      <span className="principal__resumen-fila">
                        <strong>{persona.name}</strong>

                        {ultimoMensaje && (
                          <time dateTime={ultimoMensaje.hora}>
                            {ultimoMensaje.hora}
                          </time>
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
            })}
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
            <Chat key={contacto.id} contacto={contacto} />
        ) : contactoId ? (
            <NotFoundScreen />
        ) : (
            <p className="principal__vacio">Aún no has seleccionado ningún chat.</p>
        )}

        {mostrarPanelMovil && (
            <Link
            className="principal__volver"
            to={{ pathname: '/chats', search: searchParams.toString() }}
            >
            <span aria-hidden="true">←</span> Volver a contactos
            </Link>
        )}
        </main>
      </div>
    </div>
  )
}