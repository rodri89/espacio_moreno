export default function Logo({ size = 44, light = true }) {
  const stroke = light ? '#F5EFE4' : '#2B3A5E'
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="Espacio Moreno">
      <circle cx="25" cy="32" r="13" fill="none" stroke={stroke} strokeWidth="2" />
      <circle cx="39" cy="32" r="13" fill="none" stroke={stroke} strokeWidth="2" />
      <path d="M32 21.2a13 13 0 0 1 0 21.6a13 13 0 0 1 0-21.6z" fill="#B8895F" opacity=".85" />
    </svg>
  )
}
