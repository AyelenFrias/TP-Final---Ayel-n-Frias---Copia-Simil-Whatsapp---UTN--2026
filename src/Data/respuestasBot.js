export const respuestasBot = [
  {
    patron: /\b(para cuando|cuando se entrega|fecha de entrega)\b/,
    respuesta: 'Se entrega el 10 de diciembre a las 23:59.',
  },
  {
    patron:
      /\b(que hay que entregar|que (links?|enlaces?) tengo que mandar|que tengo que entregar)\b/,
    respuesta:
      'Tenés que entregar el enlace al repositorio de GitHub y el enlace a la app desplegada.',
  },
  {
    patron:
      /\b(donde lo subo|donde subo el (tp|proyecto)|vercel|github|desplegar|deploy)\b/,
    respuesta: 'Podés subir el código a GitHub y desplegar la app en Vercel.',
  },
  {
    patron: /\bconsignas?\b/,
    respuesta: 'Sí, te paso la consigna después.',
  },
  {
    patron: /\b(me ayudas|me podes ayudar|tengo una duda|necesito ayuda)\b/,
    respuesta: 'Dale, contame qué parte estás haciendo.',
  },
  {
    patron: /\b(chau|hasta luego|nos vemos)\b/,
    respuesta: '¡Nos vemos! Suerte con el TP.',
  },
  {
    patron: /\bgracias\b/,
    respuesta: '¡De nada!',
  },
  {
    patron: /\b(hola|buenas|buen dia|buenos dias)\b/,
    respuesta: '¡Hola! ¿Cómo estás?',
  },
  {
    patron: /^(?:(?:todo|muy) )?bien\b/,
    respuesta: '¡Me alegro! Yo también. ¿En qué te ayudo?',
  },
]

export const respuestaPorDefecto = '¿Me lo podés decir de otra forma?'
