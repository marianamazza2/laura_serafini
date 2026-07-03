import type { ReactNode } from 'react'

/**
 * El trazo de pincel bajo una palabra — seña de identidad de la marca.
 * Renderiza un <em>, cuyo subrayado SVG está definido globalmente en index.css.
 * Sobre el fondo carbón (sección "Qué es") el color lo ajusta `.quees em`.
 */
export function Underline({ children }: { children: ReactNode }) {
  return <em>{children}</em>
}
