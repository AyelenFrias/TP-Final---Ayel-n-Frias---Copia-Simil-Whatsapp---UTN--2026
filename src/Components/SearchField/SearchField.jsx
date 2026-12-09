import './SearchField.css'

export default function SearchField({
  id,
  label,
  placeholder,
  value,
  onChange,
  autoFocus = false,
  className = '',
}) {
  return (
    <div className={`search-field ${className}`.trim()}>
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type="search"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        autoFocus={autoFocus}
      />
    </div>
  )
}
