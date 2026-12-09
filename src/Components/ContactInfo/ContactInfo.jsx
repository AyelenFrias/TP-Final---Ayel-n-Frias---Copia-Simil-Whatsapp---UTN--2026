import Avatar from '../Avatar/Avatar.jsx'
import Icon from '../Icon/Icon.jsx'
import './ContactInfo.css'

export default function ContactInfo({ contacto, onCerrar }) {
  return (
    <aside className="chat__ficha" aria-labelledby="titulo-ficha">
      <header className="chat__encabezado">
        <h2 id="titulo-ficha">Información del contacto</h2>

        <button
          className="chat__icono"
          type="button"
          aria-label="Cerrar información del contacto"
          onClick={onCerrar}
        >
          <Icon name="close" />
        </button>
      </header>

      <div className="chat__ficha-datos">
        <Avatar nombre={contacto.name} />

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
        onClick={onCerrar}
      >
        <Icon name="arrow-left" />
        Volver a la conversación
      </button>
    </aside>
  )
}
