import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { useAuth } from '../../Context/authContext.js'
import './Login.css'

export default function Login() {
  const [identificador, setIdentificador] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()
  const location = useLocation()
  const { iniciarSesion } = useAuth()

  const dato = identificador.trim()
  const correoValido = /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(dato)
  const telefonoValido = /^\d{10}$/.test(dato)

  const passwordValida =
    password.length >= 8 &&
    /^\p{Lu}/u.test(password) &&
    /\d/.test(password)

  const puedeIngresar = (correoValido || telefonoValido) && passwordValida

  function handleSubmit(event) {
    event.preventDefault()

    if (!puedeIngresar) return

    iniciarSesion(dato)

    const desde = location.state?.desde
    const destino = desde
      ? `${desde.pathname}${desde.search}${desde.hash ?? ''}`
      : '/chats'

    navigate(destino, { replace: true })
  }

  return (
    <main className="login">
      <section className="login__card" aria-labelledby="login-title">
        <h1 id="login-title">Iniciar sesión</h1>

        <form className="login__form" onSubmit={handleSubmit}>
          <div className="login__field">
            <label htmlFor="identificador">Correo electrónico o teléfono</label>
            <input
              id="identificador"
              name="identificador"
              type="text"
              autoComplete="username"
              placeholder="pepe@gmail.com o 1123456789"
              value={identificador}
              onChange={(event) => setIdentificador(event.target.value)}
              required
            />
          </div>

          <div className="login__field">
            <label htmlFor="password">Contraseña</label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="Ingresá tu contraseña"
              aria-describedby="password-regla"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
            <small className="login__ayuda" id="password-regla">
              Mínimo 8 caracteres. Empezá con una mayúscula e incluí al menos un número.
            </small>
          </div>

          <button type="submit" disabled={!puedeIngresar}>
            Ingresar
          </button>
        </form>
      </section>
    </main>
  )
}
