import { Link } from 'react-router'
import './NotFoundScreen.css'

export default function NotFoundScreen() {
  return (
    <section className="not-found" aria-labelledby="not-found-title">
      <h1 id="not-found-title">404 · Página no encontrada</h1>
      <p>La dirección que ingresaste no corresponde a una página de la app.</p>

      <Link className="home__login" to="/">
        Volver al inicio
      </Link>
    </section>
  )
}