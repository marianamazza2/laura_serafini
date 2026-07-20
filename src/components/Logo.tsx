type LogoProps = {
  /** Etiqueta accesible del enlace/mark. */
  label?: string
}

// Sello circular: badge sólido terracota con las iniciales "LS" (Laura Serafini)
// en serif clásica, color crema. Funciona como ícono chico (favicon, redes).
export function Logo({ label = 'Laura Serafini' }: LogoProps) {
  return (
    <span className="brand" aria-label={label}>
      <svg
        className="brand-mono"
        viewBox="0 0 100 100"
        role="img"
        aria-hidden="true"
      >
        <circle className="mono-bg" cx="50" cy="50" r="50" />
        <text
          className="mono-txt"
          x="50"
          y="52"
          textAnchor="middle"
          dominantBaseline="central"
        >
          LS
        </text>
      </svg>
    </span>
  )
}
