import { Link } from 'react-router'
import LogoWhatsApp from '../../Components/LogoWhatsApp/LogoWhatsApp.jsx'
import './Home.css'

export default function Home() {
  return (
    <main className="home">
      <LogoWhatsApp className="home__logo" />
      <h1>WhatsApp</h1>

      <Link className="home__login" to="/login">
        Iniciar sesión
      </Link>
    </main>
  )
}
