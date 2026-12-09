import { useState } from 'react'
import {
  Outlet,
  useMatch,
  useNavigate,
  useSearchParams,
} from 'react-router'
import AppHeader from '../../Components/AppHeader/AppHeader.jsx'
import BackToContacts from '../../Components/BackToContacts/BackToContacts.jsx'
import ContactList from '../../Components/ContactList/ContactList.jsx'
import MainMenu from '../../Components/MainMenu/MainMenu.jsx'
import { useAuth } from '../../Context/authContext.js'
import { useChats } from '../../Context/chatContext.js'
import { contactos } from '../../Data/contactos.js'
import './Principal.css'

export default function Principal() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [ultimoContactoId, setUltimoContactoId] = useState(null)
  const { mensajes } = useChats()
  const { usuario, cerrarSesion } = useAuth()
  const navigate = useNavigate()
  const matchContacto = useMatch('/chats/:contactoId')
  const matchPerfil = useMatch('/chats/perfil')

  const esPerfil = Boolean(matchPerfil)
  const contactoId = esPerfil ? undefined : matchContacto?.params.contactoId
  const mostrarPanelMovil = Boolean(contactoId) || esPerfil
  const rutaMensajes = ultimoContactoId
    ? `/chats/${ultimoContactoId}`
    : '/chats'

  const busqueda = searchParams.get('buscar') ?? ''
  const filtro = busqueda.trim().toLocaleLowerCase('es')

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

  function handleCerrarSesion() {
    cerrarSesion()
    navigate('/login', { replace: true })
  }

  return (
    <div className="principal">
      <AppHeader />

      <div
        className={
          mostrarPanelMovil
            ? 'principal__cuerpo principal__cuerpo--panel-abierto'
            : 'principal__cuerpo'
        }
      >
        <MainMenu
          rutaMensajes={rutaMensajes}
          usuario={usuario}
          onCerrarSesion={handleCerrarSesion}
        />

        <ContactList
          contactos={contactosFiltrados}
          ultimosMensajes={ultimosMensajes}
          contactoActivoId={contactoId}
          busqueda={busqueda}
          onBuscar={handleBuscar}
          search={searchParams.toString()}
          onSeleccionar={setUltimoContactoId}
        />

        <main className="principal__panel">
          <Outlet />

          {mostrarPanelMovil && (
            <BackToContacts search={searchParams.toString()} />
          )}
        </main>
      </div>
    </div>
  )
}
