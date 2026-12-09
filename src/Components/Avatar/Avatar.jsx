import './Avatar.css'

export default function Avatar({ nombre, className = '' }) {
  const inicial = (nombre ?? '').trim().charAt(0).toUpperCase()

  return (
    <span className={`principal__avatar ${className}`.trim()} aria-hidden="true">
      {inicial}
    </span>
  )
}
