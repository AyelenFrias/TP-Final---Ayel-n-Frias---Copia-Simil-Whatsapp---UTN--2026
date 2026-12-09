import './FormularioMensaje.css'

export default function FormularioMensaje({ valor, onChange, onSubmit }) {
  function handleKeyDown(event) {
    if (event.nativeEvent.isComposing) return

    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      event.currentTarget.form.requestSubmit()
    }
  }

  return (
    <form className="chat__formulario" onSubmit={onSubmit}>
      <textarea
        aria-label="Mensaje"
        placeholder="Escribí un mensaje"
        rows={2}
        value={valor}
        onChange={onChange}
        onKeyDown={handleKeyDown}
      />

      <button type="submit" disabled={!valor.trim()}>
        Enviar
      </button>
    </form>
  )
}
