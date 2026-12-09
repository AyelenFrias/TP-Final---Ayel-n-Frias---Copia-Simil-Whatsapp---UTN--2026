# Simulador de mensajería | Trabajo final Frontend UTN

Trabajo práctico final del curso de Frontend de la Diplomatura en Desarrollo Full Stack de la UTN.

**Autora:** Ayelén Frías

- [Aplicación desplegada en Vercel](https://tp-final-ayel-n-frias-copia-simil-w.vercel.app/)
- [Repositorio en GitHub](https://github.com/AyelenFrias/TP-Final---Ayel-n-Frias---Copia-Simil-Whatsapp---UTN--2026)

## Sobre el proyecto

El desafío fue desarrollar una aplicación de mensajería inspirada en WhatsApp Web. La app simula el inicio de sesión y las conversaciones con 50 contactos ficticios. Las respuestas automáticas se generan en el navegador según lo que escribe el usuario.

Esta es la versión revisada después de la devolución del profesor. La funcionalidad principal se mantiene, pero el código se reorganizó en componentes y archivos con responsabilidades más claras.

## Actualización a partir de las sugerencias del profesor

Después de la primera entrega, tomé las sugerencias del profesor y revisé el proyecto para optimizar su organización. La idea fue sumar componentes, separar responsabilidades y dejar un código más fácil de leer, mantener y ampliar.

| Antes | Ahora |
| --- | --- |
| La interfaz y la lógica estaban concentradas en pocos archivos. | La app está dividida en pantallas y componentes. Cada componente tiene su archivo `.jsx` y su `.css`. |
| Los datos de contactos, perfil y respuestas del bot estaban mezclados con la interfaz. | Los datos fijos están en `src/Data/` y la lógica del bot en `src/Utils/`. |
| Las rutas no tenían protección ni estaban anidadas. | Las rutas de chats están anidadas con `Outlet` y protegidas con `ProtectedRoute`. |
| El perfil mostraba datos fijos. | El perfil toma el nombre de `src/Data/perfil.js` y el identificador ingresado en el login, guardados en la sesión. |
| Los íconos eran emojis o pictogramas. | Se reemplazaron por íconos SVG propios, reutilizables y accesibles. |
| Los botones no tenían un comportamiento uniforme con el teclado. | Los controles son botones nativos y los formularios se pueden enviar con Enter. |
| La vista móvil tenía detalles de espaciado y navegación. | Se ajustó el modo móvil en pantallas de 900 px o menos, con enlaces para volver a la lista. |

Además, se incorporaron estas mejoras:

- **Componentes reutilizables:** `AppHeader`, `MainMenu`, `ContactList`, `ContactListItem`, `SearchField`, `Avatar`, `ChatHeader`, `MessageList`, `MessageItem`, `FormularioMensaje`, `ContactInfo`, `PerfilUsuario`, `EmptyChatState`, `BackToContacts`, `Icon` y `LogoWhatsApp`.
- **Separación de contextos:** `AuthProvider` maneja la sesión y `ChatProvider` maneja los mensajes. Cada uno tiene su archivo de contexto y su hook (`useAuth`, `useChats`).
- **Rutas más claras:** `/chats`, `/chats/:contactoId` y `/chats/perfil`. Si el contacto no existe, se muestra la pantalla 404.
- **Protección de rutas:** si alguien intenta entrar a `/chats` sin iniciar sesión, vuelve al login. Después de ingresar, regresa a la ruta que quería abrir.
- **Detalles de interfaz:** logo de WhatsApp con el color de los botones, indicación de contraseña en rojo, sin borde visible en el `textarea`, más espacio antes del formulario y mensaje de chat vacío centrado.

### ¿Por qué se hizo así?

Al dividir la app en componentes, cada parte se entiende mejor y se puede reutilizar. Al separar datos, lógica y estilos, también es más simple cambiar una respuesta del bot, agregar un contacto o modificar un botón sin tocar toda la aplicación.

En este README, “optimizar” significa **ordenar y reutilizar el código**, no solamente hacer que la app cargue más rápido.

## Cómo se organiza el proyecto

```text
src/
├── Components/   → piezas reutilizables de la interfaz
├── Context/      → sesión y mensajes compartidos
├── Data/         → contactos, perfil y respuestas automáticas
├── Routes/       → protección de rutas y carga de cada chat
├── Screens/      → Home, Login, Principal y pantalla 404
├── Utils/        → funciones auxiliares, como la búsqueda de respuestas
├── App.jsx       → definición general de las rutas
└── main.jsx      → inicio de la aplicación React
```

- **Screens:** son las páginas completas.
- **Components:** son las partes que se repiten o que conviene mantener separadas.
- **Context:** guarda información que necesitan varias pantallas al mismo tiempo.
- **Data:** contiene los datos que no cambian, separados de la interfaz.
- **Utils:** contiene funciones que no son componentes, como la que busca la respuesta del bot.
- **Routes:** contiene los componentes que controlan el acceso y la carga de cada conversación.

## Funcionalidades

- Inicio de sesión simulado con validación de correo electrónico o teléfono de 10 dígitos.
- Validación de contraseña: mínimo 8 caracteres, debe empezar con mayúscula e incluir al menos un número.
- Sesión guardada en `localStorage`, para no tener que iniciar sesión de nuevo al recargar.
- Rutas protegidas: sin sesión, la app redirige al login y luego vuelve a la ruta solicitada.
- Búsqueda de contactos mientras se escribe. El filtro queda en la URL mediante `useSearchParams`.
- Lista de chats ordenada por la actividad más reciente, con hora y texto del último mensaje.
- Conversaciones con 50 contactos ficticios.
- Envío de mensajes con hora y confirmación de lectura simulada.
- Envío con el botón o con Enter. `Shift + Enter` agrega un salto de línea.
- Respuestas automáticas del bot según el texto enviado.
- Búsqueda de palabras dentro de una conversación.
- Ficha del contacto con teléfono y correo electrónico.
- Perfil del usuario con el nombre y el identificador ingresado en el login.
- Historial guardado en `localStorage` para recuperarlo al recargar en el mismo navegador.
- Mensaje de “Todavía no hay mensajes” centrado cuando la conversación está vacía.
- Pantalla 404 para rutas o contactos inexistentes.
- Vista adaptable: en escritorio se ven la lista y el chat juntos; en pantallas de 900 px o menos se muestran en pantallas separadas con un enlace para volver.
- Íconos SVG en lugar de emojis.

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
2. Ingresá un correo con formato válido o un teléfono de 10 dígitos. La contraseña debe tener al menos 8 caracteres, empezar con mayúscula e incluir un número. Por ejemplo: `pepe@example.com` o `1123456789`, con la contraseña `Prueba123`.
3. Buscá un contacto por su nombre y abrí la conversación.
4. Enviá `Hola`, `¿Tenés las consignas del TP?` o `¿Cuándo se entrega?` para probar las respuestas automáticas. También podés presionar Enter para enviar y `Shift + Enter` para hacer un salto de línea.
5. Usá la lupa para buscar una palabra dentro del chat o tocá el nombre del contacto para ver su ficha.
6. Entrá a **Mi perfil** desde el menú para ver el nombre y el identificador de la sesión.
7. Probá cerrar sesión y entrar de nuevo a `/chats` para comprobar que la ruta está protegida.

## Tecnologías utilizadas

- **React 19 y React DOM** para construir la interfaz.
- **React Router 8** para las rutas, los parámetros de cada contacto, la búsqueda en la URL y la protección de rutas.
- **React Context y hooks** (`useState`, `useEffect`, `useRef`, `useContext`) para compartir la sesión y los mensajes.
- **Vite 8** como servidor de desarrollo y herramienta de compilación.
- **CSS** para los estilos, los componentes y la adaptación a distintos tamaños de pantalla.
- **localStorage** para guardar la sesión y el historial.
- **SVG** para los íconos y el logo.

## Desafíos durante el desarrollo

Este trabajo fue un desafío muy grande para mí. Llevar a la práctica lo que veníamos trabajando en clase me costó bastante. Son muchos conceptos y mucha lógica que uno tiene que internalizar en poco tiempo y después aplicar. Me apoyé muchísimo en mis apuntes, revisé los ejemplos de clase y volví a probar varias veces. Cuando algo seguía sin salirme, también hice consultas a la IA para orientarme y poder avanzar.

Me llevó tiempo y esfuerzo llegar al resultado final, pero estoy muy contenta y conforme con lo que logré. Sé que todavía hay cosas que me cuestan y que necesito seguir practicando para afianzar lo aprendido. Quiero seguir haciendo proyectos para ganar confianza y que, con la práctica, cada vez me resulte un poco más fácil.

Con la devolución del profesor, el desafío fue volver sobre el código y reorganizarlo sin romper lo que ya funcionaba. Aprendí a dividir la aplicación en componentes, separar responsabilidades y pensar mejor las rutas. Todavía me falta práctica, pero esta segunda versión me ayudó a entender que un proyecto no termina cuando funciona: también hay que ordenarlo para que otra persona pueda leerlo y mantenerlo.
