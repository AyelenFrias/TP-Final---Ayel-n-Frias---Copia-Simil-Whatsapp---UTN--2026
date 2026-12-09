import { useEffect, useRef, useState } from 'react'
import { ChatContext } from './chatContext.js'
import { obtenerRespuesta } from '../Utils/obtenerRespuesta.js'

const mensajesIniciales = [
  { id: 'pepe-1', contactoId: 1, texto: '¡Hola! ¿Cómo estás?', hora: '16:20', enviado: false },
  { id: 'pepe-2', contactoId: 1, texto: 'Bien, ¿tenés la consigna del trabajo?', hora: '16:21', enviado: true },
  { id: 'pepe-3', contactoId: 1, texto: 'Sí, te la paso después.', hora: '16:22', enviado: false },
]

function crearMensaje(contactoId, texto, enviado) {
  return {
    id: crypto.randomUUID(),
    contactoId,
    texto,
    enviado,
    hora: new Date().toLocaleTimeString('es-AR', {
      hour: '2-digit',
      minute: '2-digit',
    }),
  }
}

export function ChatProvider({ children }) {
  const [mensajes, setMensajes] = useState(() => {
    try {
      const guardados = localStorage.getItem('tp-utn-mensajes')
      const historial = guardados ? JSON.parse(guardados) : null

      return Array.isArray(historial) ? historial : mensajesIniciales
    } catch {
      return mensajesIniciales
    }
  })

  const temporizadores = useRef(new Set())

  useEffect(() => {
    try {
      localStorage.setItem('tp-utn-mensajes', JSON.stringify(mensajes))
    } catch (error) {
      console.warn('No se pudo guardar el historial de mensajes.', error)
    }
  }, [mensajes])

  useEffect(() => {
    const pendientes = temporizadores.current

    return () => {
      pendientes.forEach((temporizador) => clearTimeout(temporizador))
      pendientes.clear()
    }
  }, [])

  function enviarMensaje(contactoId, texto) {
    const contenido = texto.trim()
    if (!contenido) return

    const mensaje = crearMensaje(contactoId, contenido, true)
    setMensajes((anteriores) => [...anteriores, mensaje])

    const temporizador = setTimeout(() => {
      const respuesta = crearMensaje(contactoId, obtenerRespuesta(contenido), false)
      setMensajes((anteriores) => [...anteriores, respuesta])
      temporizadores.current.delete(temporizador)
    }, 700)

    temporizadores.current.add(temporizador)
  }

  return (
    <ChatContext.Provider value={{ mensajes, enviarMensaje }}>
      {children}
    </ChatContext.Provider>
  )
}
