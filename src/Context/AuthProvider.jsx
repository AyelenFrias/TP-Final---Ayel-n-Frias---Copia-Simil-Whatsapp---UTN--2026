import { useEffect, useState } from 'react'
import { AuthContext } from './authContext.js'
import { perfil } from '../Data/perfil.js'

const CLAVE_SESION = 'tp-utn-sesion'

function leerSesion() {
  try {
    const guardada = localStorage.getItem(CLAVE_SESION)
    if (!guardada) return null

    const sesion = JSON.parse(guardada)
    return sesion && typeof sesion === 'object' ? sesion : null
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(leerSesion)

  useEffect(() => {
    try {
      if (usuario) {
        localStorage.setItem(CLAVE_SESION, JSON.stringify(usuario))
      } else {
        localStorage.removeItem(CLAVE_SESION)
      }
    } catch (error) {
      console.warn('No se pudo guardar la sesión.', error)
    }
  }, [usuario])

  function iniciarSesion(identificador) {
    setUsuario({
      ...perfil,
      identificador: identificador.trim(),
    })
  }

  function cerrarSesion() {
    setUsuario(null)
  }

  return (
    <AuthContext.Provider value={{ usuario, iniciarSesion, cerrarSesion }}>
      {children}
    </AuthContext.Provider>
  )
}
