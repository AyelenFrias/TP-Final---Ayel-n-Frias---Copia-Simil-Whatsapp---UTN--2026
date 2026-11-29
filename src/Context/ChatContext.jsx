import { createContext, useContext, useEffect, useRef, useState } from 'react'

const ChatContext = createContext(null)

const mensajesIniciales = [
  { id: 'pepe-1', contactoId: 1, texto: '¡Hola! ¿Cómo estás?', hora: '16:20', enviado: false },
  { id: 'pepe-2', contactoId: 1, texto: 'Bien, ¿tenés la consigna del trabajo?', hora: '16:21', enviado: true },
  { id: 'pepe-3', contactoId: 1, texto: 'Sí, te la paso después.', hora: '16:22', enviado: false },
]

function obtenerRespuesta(texto) {
  const mensaje = texto
    .toLocaleLowerCase('es')
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/\s+/g, ' ')
    .trim()

  if (/\b(para cuando|cuando se entrega|fecha de entrega)\b/.test(mensaje)) {
    return 'Se entrega el 10 de diciembre a las 23:59.'
  }

  if (/\b(que hay que entregar|que (links?|enlaces?) tengo que mandar|que tengo que entregar)\b/.test(mensaje)) {
    return 'Tenés que entregar el enlace al repositorio de GitHub y el enlace a la app desplegada.'
  }

  if (/\b(donde lo subo|donde subo el (tp|proyecto)|vercel|github|desplegar|deploy)\b/.test(mensaje)) {
    return 'Podés subir el código a GitHub y desplegar la app en Vercel.'
  }

  if (/\bconsignas?\b/.test(mensaje)) {
    return 'Sí, te paso la consigna después.'
  }

  if (/\b(me ayudas|me podes ayudar|tengo una duda|necesito ayuda)\b/.test(mensaje)) {
    return 'Dale, contame qué parte estás haciendo.'
  }

  if (/\b(chau|hasta luego|nos vemos)\b/.test(mensaje)) {
    return '¡Nos vemos! Suerte con el TP.'
  }

  if (/\bgracias\b/.test(mensaje)) {
    return '¡De nada!'
  }

  if (/\b(hola|buenas|buen dia|buenos dias)\b/.test(mensaje)) {
    return '¡Hola! ¿Cómo estás?'
  }

  if (/^(?:(?:todo|muy) )?bien\b/.test(mensaje)) {
    return '¡Me alegro! Yo también. ¿En qué te ayudo?'
  }

  return '¿Me lo podés decir de otra forma?'
}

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

useEffect(() => {
  try {
    localStorage.setItem('tp-utn-mensajes', JSON.stringify(mensajes))
  } catch (error) {
    console.warn('No se pudo guardar el historial de mensajes.', error)
  }
}, [mensajes])


  const temporizadores = useRef(new Set())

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

export function useChats() {
  return useContext(ChatContext)
}