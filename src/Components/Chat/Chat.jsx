import { useEffect, useRef, useState } from 'react'
import { useChats } from '../../Context/ChatContext.jsx'
import './Chat.css'

export default function Chat({ contacto }) {
  const [mostrarFicha, setMostrarFicha] = useState(false)
  const [mostrarBuscador, setMostrarBuscador] = useState(false)
  const [busqueda, setBusqueda] = useState('')
  const [borrador, setBorrador] = useState('')
  const { mensajes, enviarMensaje } = useChats()
  const listaMensajesRef = useRef(null)

  const inicial = contacto.name.charAt(0).toUpperCase()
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
        <header className="chat__encabezado">
          <button
            className="chat__contacto"
            type="button"
            aria-expanded={mostrarFicha}
            onClick={() => setMostrarFicha(!mostrarFicha)}
          >
            <span className="principal__avatar" aria-hidden="true">
              {inicial}
            </span>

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
            onClick={alternarBuscador}
          >
            <span aria-hidden="true">🔍</span>
          </button>
        </header>

        {mostrarBuscador && (
          <div className="chat__buscador">
            <label htmlFor="buscar-mensajes">Buscar en esta conversación</label>
            <input
              id="buscar-mensajes"
              type="search"
              placeholder="Escribí una palabra"
              value={busqueda}
              onChange={(event) => setBusqueda(event.target.value)}
              autoFocus
            />
          </div>
        )}

        <div className="chat__historial" ref={listaMensajesRef}>
        {mensajesVisibles.length > 0 ? (
          <ul className="chat__mensajes">
            {mensajesVisibles.map((mensaje) => (
              <li
                key={mensaje.id}
                className={mensaje.enviado ? 'chat__mensaje--enviado' : ''}
              >
                <p>{mensaje.texto}</p>

                <div className="chat__meta">
                  <time dateTime={mensaje.hora}>{mensaje.hora}</time>

                  {mensaje.enviado && (
                    <span className="chat__visto" role="img" aria-label="Visto">
                      ✓✓
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p role="status">
            {filtro ? 'No se encontraron mensajes.' : 'Todavía no hay mensajes.'}
          </p>
        )}
        </div>
        
        <form className="chat__formulario" onSubmit={handleEnviar}>
          <textarea
            aria-label="Mensaje"
            placeholder="Escribí un mensaje"
            rows={2}
            value={borrador}
            onChange={(event) => setBorrador(event.target.value)}
          />

          <button type="submit" disabled={!borrador.trim()}>
            Enviar
          </button>
        </form>
      </section>

      {mostrarFicha && (
        <aside className="chat__ficha" aria-labelledby="titulo-ficha">
          <header className="chat__encabezado">
            <h2 id="titulo-ficha">Información del contacto</h2>

            <button
              className="chat__icono"
              type="button"
              aria-label="Cerrar información del contacto"
              onClick={() => setMostrarFicha(false)}
            >
              ×
            </button>
          </header>

          <div className="chat__ficha-datos">
            <span className="principal__avatar" aria-hidden="true">
              {inicial}
            </span>

            <h3>{contacto.name}</h3>

            <dl>
              <dt>Teléfono</dt>
              <dd>{contacto.telefono}</dd>
              <dt>Correo electrónico</dt>
              <dd>{contacto.email}</dd>
            </dl>
          </div>
          <button
            className="chat__volver-ficha"
            type="button"
            onClick={() => setMostrarFicha(false)}
            >
            <span aria-hidden="true">←</span> Volver a la conversación
            </button>
        </aside>
      )}
    </div>
  )
}