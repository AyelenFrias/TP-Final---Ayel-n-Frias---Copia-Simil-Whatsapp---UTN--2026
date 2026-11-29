# Simulador de mensajería | Trabajo final Frontend UTN

Trabajo práctico final del curso de Frontend de la Diplomatura en Desarrollo Full Stack de la UTN.

**Autora:** Ayelén Frías

- [Aplicación desplegada en Vercel](https://tp-final-ayel-n-frias-copia-simil-w.vercel.app/)
- [Repositorio en GitHub](https://github.com/AyelenFrias/TP-Final---Ayel-n-Frias---Copia-Simil-Whatsapp---UTN--2026)

## Sobre el proyecto

El desafío fue desarrollar una aplicación de mensajería inspirada en WhatsApp Web. El proyecto simula el inicio de sesión y las conversaciones con 50 contactos ficticios. Las respuestas automáticas se generan en el navegador según lo que escribe el usuario.

## Mensajes y respuestas automáticas

Podés probar estos mensajes en la conversación con cualquier contacto:

- **«Hola», «Buenas» o «Buen día»** → ¡Hola! ¿Cómo estás?
- **«Bien», «Todo bien» o «Bien, ¿y vos?»** → ¡Me alegro! Yo también. ¿En qué te ayudo?
- **«¿Tenés la consigna?» o «¿Tenés las consignas del TP?»** → Sí, te paso la consigna después.
- **«¿Para cuándo es?» o «¿Cuándo se entrega?»** → Se entrega el 10 de diciembre a las 23:59.
- **«¿Qué hay que entregar?» o «¿Qué links tengo que mandar?»** → Tenés que entregar el enlace al repositorio de GitHub y el enlace a la app desplegada.
- **«¿Dónde lo subo?» o «¿Se puede usar Vercel?»** → Podés subir el código a GitHub y desplegar la app en Vercel.
- **«¿Me ayudás?» o «Tengo una duda»** → Dale, contame qué parte estás haciendo.
- **«Gracias» o «Muchas gracias»** → ¡De nada!
- **«Chau», «Hasta luego» o «Nos vemos»** → ¡Nos vemos! Suerte con el TP.
- **Si el mensaje no coincide con ninguna regla** → ¿Me lo podés decir de otra forma?

El bot reconoce las frases con o sin tildes y mayúsculas. Si un mensaje incluye un saludo y una pregunta del TP, como «Hola, ¿tenés las consignas?», responde a la pregunta.

## Cómo probar la aplicación

1. Abrí la app y seleccioná **Iniciar sesión**.
2. Ingresá cualquier correo electrónico con formato válido o un número de teléfono de 10 dígitos. Elegí una contraseña de prueba de al menos 8 caracteres que empiece con una mayúscula e incluya al menos un número. Podés usar, por ejemplo, `pepe@example.com` o `1123456789` y la contraseña `Prueba123`. El inicio de sesión es simulado y solo valida el formato de los datos.
3. Buscá un contacto por su nombre y abrí la conversación.
4. Enviá `Hola`, `¿Tenés las consignas del TP?` o `¿Cuándo se entrega?` para probar las respuestas automáticas.
5. Usá la lupa para buscar una palabra dentro del chat o tocá el nombre del contacto para ver su ficha.

## Funcionalidades

- Inicio de sesión simulado con validación de correo o teléfono y contraseña.
- Búsqueda de contactos mientras se escribe. El filtro queda en la URL mediante `useSearchParams`.
- Envío de mensajes con hora y confirmación de lectura simulada.
- Lista de chats ordenada por la actividad más reciente, con la hora y el texto del último mensaje.
- Historial guardado en `localStorage` para recuperarlo al recargar en el mismo navegador.
- Vista adaptable. En escritorio se muestran la lista y el chat juntos. Hasta 640 px, se muestran en pantallas separadas con enlaces para volver.

## Tecnologías utilizadas

- **React y React DOM** para construir y mostrar la interfaz.
- **React Router** para manejar las rutas, los parámetros de cada contacto y los parámetros de búsqueda.
- **React Context y `useState`** para compartir los mensajes y manejar el estado de los formularios y la interfaz.
- **Vite** como servidor de desarrollo y herramienta de compilación.
- **CSS** para los estilos y la adaptación a distintos tamaños de pantalla.

## Desafíos durante el desarrollo

Este trabajo fue un desafío muy grande para mí. Llevar a la práctica lo que veníamos trabajando en clase me costó bastante. Son muchos conceptos y mucha lógica que uno tiene que internalizar en poco tiempo y después aplicar. Me apoyé muchísimo en mis apuntes, revisé los ejemplos de clase y volví a probar varias veces. Cuando algo seguía sin salirme, también hice consultas a la IA para orientarme y poder avanzar.

Me llevó tiempo y esfuerzo llegar al resultado final, pero estoy muy contenta y conforme con lo que logré. Sé que todavía hay cosas que me cuestan y que necesito seguir practicando para afianzar lo aprendido. Quiero seguir haciendo proyectos para ganar confianza y que, con la práctica, cada vez me resulte un poco más fácil.

