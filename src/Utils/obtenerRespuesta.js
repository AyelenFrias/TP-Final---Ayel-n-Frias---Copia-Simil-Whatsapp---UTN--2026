import { respuestaPorDefecto, respuestasBot } from '../Data/respuestasBot.js'

function normalizarTexto(texto) {
  return texto
    .toLocaleLowerCase('es')
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/\s+/g, ' ')
    .trim()
}

export function obtenerRespuesta(texto) {
  const mensaje = normalizarTexto(texto)
  const coincidencia = respuestasBot.find(({ patron }) => patron.test(mensaje))

  return coincidencia?.respuesta ?? respuestaPorDefecto
}
