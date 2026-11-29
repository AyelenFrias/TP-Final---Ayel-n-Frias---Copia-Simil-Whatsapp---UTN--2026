import { Link } from 'react-router'
import './Home.css'

export default function Home() {
  return (
    <main className="home">
      <h1>WhatsApp</h1>

      <Link className="home__login" to="/login">
        Iniciar sesión
      </Link>
    </main>
  )
}