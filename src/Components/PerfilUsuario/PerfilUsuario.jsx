import { useAuth } from '../../Context/authContext.js'
import './PerfilUsuario.css'

export default function PerfilUsuario() {
  const { usuario } = useAuth()

  return (
    <section className="perfil" aria-labelledby="perfil-titulo">
      <h1 id="perfil-titulo">Mi perfil</h1>
      <p>{usuario?.nombre}</p>
      <p>{usuario?.identificador}</p>
    </section>
  )
}
