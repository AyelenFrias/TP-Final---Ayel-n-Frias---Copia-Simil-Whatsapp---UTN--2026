import ContactListItem from '../ContactListItem/ContactListItem.jsx'
import SearchField from '../SearchField/SearchField.jsx'
import './ContactList.css'

export default function ContactList({
  contactos,
  ultimosMensajes,
  contactoActivoId,
  busqueda,
  onBuscar,
  search,
  onSeleccionar,
}) {
  return (
    <aside className="principal__contactos" aria-labelledby="titulo-chats">
      <h2 id="titulo-chats">Chats</h2>

      <SearchField
        className="principal__buscador"
        id="buscar-contactos"
        label="Buscar contacto"
        placeholder="Escribí una letra o un nombre"
        value={busqueda}
        onChange={onBuscar}
      />

      <ul>
        {contactos.map((persona) => {
          const ultimoMensaje = ultimosMensajes.get(persona.id)?.mensaje

          return (
            <ContactListItem
              key={persona.id}
              contacto={persona}
              ultimoMensaje={ultimoMensaje}
              activo={String(persona.id) === contactoActivoId}
              search={search}
              onSeleccionar={() => onSeleccionar(persona.id)}
            />
          )
        })}
      </ul>
    </aside>
  )
}
