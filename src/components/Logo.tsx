type LogoProps = {
  /** Etiqueta accesible del enlace/mark. */
  label?: string
}

// Logo de Laura Serafini (mandala). Se recorta en círculo desde el CSS
// (.brand-mono) para el sello chico de header, footer y redes.
export function Logo({ label = 'Laura Serafini' }: LogoProps) {
  return (
    <span className="brand" aria-label={label}>
      <img
        className="brand-mono"
        src="/assets/logo.webp"
        alt={label}
        width={44}
        height={44}
      />
    </span>
  )
}
