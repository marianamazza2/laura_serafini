# Spec · Web Laura · Arteterapia

## Objetivo
Convertir el mockup HTML (`laura-arteterapia-mockup.html`) en una web one-page en **React + Vite**, componentizada y lista para deploy en Vercel. El mockup es la **fuente de verdad del diseño**: replicar layout, paleta, tipografía y espaciados tal cual. No rediseñar ni "mejorar" nada visual salvo lo que se indique acá.

## Stack
- React + Vite
- CSS plano con custom properties (los tokens ya están en el `:root` del mockup). Migrar a `index.css` global + estilos por componente. No meter Tailwind ni librerías de UI.
- Fuentes: **Newsreader** (títulos) + **DM Sans** (cuerpo), vía Google Fonts (mantener el `<link>` del mockup) o `@fontsource` si preferís self-host.
- Supabase para el formulario de contacto.
- Deploy: Vercel.

## Estructura de archivos sugerida
```
src/
  main.jsx
  App.jsx
  index.css              → tokens :root + estilos base + clases compartidas del mockup
  lib/supabase.js        → cliente supabase-js
  components/
    Nav.jsx
    Hero.jsx
    Sobre.jsx            → "Acerca de mí"
    QueEs.jsx
    Metodologia.jsx
    Galeria.jsx
    Contacto.jsx
    Footer.jsx
    Underline.jsx        → el trazo (reemplaza el <em>)
    Reveal.jsx           → wrapper de scroll-reveal (IntersectionObserver)
  data/
    contenido.js         → arrays de pasos, beneficios, credenciales, obras
reference/
  laura-arteterapia-mockup.html   → el mockup, como referencia visual
```

## Componentes clave a extraer

### `<Underline>` — el trazo (SEÑA DE IDENTIDAD, importante)
El subrayado tipo pincelada es la firma visual de la marca. En el mockup vive en la regla `em { background-image: url(...svg brushstroke...) }`. Extraerlo a un componente reutilizable:

```jsx
// Underline.jsx
export default function Underline({ children }) {
  return <em className="trazo-underline">{children}</em>;
}
```
Mantener el mismo SVG data-URI y estilos (`background-position`, `background-size`, `white-space:nowrap`). Se usa en: Hero ("habitarte"), Qué es ("medio", que además va en **blanco** sobre el fondo carbón → clase específica), Metodología ("paso a paso"), Galería ("las obras"), Contacto ("primer paso"). Respetar exactamente esas palabras.

### `<Reveal>`
Portar el IntersectionObserver del `<script>` del mockup a un wrapper que agregue la clase `in` al entrar en viewport. Respetar `prefers-reduced-motion` (ya contemplado en el CSS).

## Secciones (orden del scroll)
Nav (sticky) → Hero → Acerca de mí → Qué es arteterapia (fondo carbón) → Metodología (paso a paso) → Galería → Contacto → Footer. Cada una a su componente, con anchors (`#acerca`, `#arteterapia`, `#metodo`, `#galeria`, `#contacto`) para el nav y el scroll suave.

## Tokens de diseño (ya definidos en el mockup, no cambiar)
- `--fondo:#F5EFE4` · `--arena:#E3D5C0` · `--terracota:#C4744E` · `--terracota-osc:#A85B38` · `--ocre:#DDA94E` · `--salvia:#93A17E` · `--carbon:#33302B`
- Serif: Newsreader · Sans: DM Sans
- Radios, sombras, clamps tipográficos: tal cual el mockup.

## Formulario de contacto (Supabase)
El mockup tiene el form con validación básica y estado de éxito. Cablear el submit a Supabase.

Tabla `contactos`:
| campo | tipo | notas |
|---|---|---|
| id | uuid | pk, `gen_random_uuid()` |
| created_at | timestamptz | default `now()` |
| nombre | text | not null |
| contacto | text | not null (email o WhatsApp) |
| motivo | text | opcional |
| mensaje | text | not null |

- Activar RLS. Policy de **insert** para el rol `anon` con `check (true)`; sin policy de select (nadie lee desde el cliente).
- Env vars: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`.
- Estados: loading, éxito (reusar el bloque `.form-ok` del mockup), error.
- *Alternativa sin backend* si Laura no quiere Supabase: Web3Forms/Formspree, o dejar solo el CTA de WhatsApp.

## Placeholders a reemplazar (marcar como TODO)
- **Copy real de Laura:** bio, credenciales, textos de secciones.
- **Fotos:** hoy hay SVGs abstractos como placeholder (retrato + obras de la galería). Reemplazar por fotos reales cuando estén; mantener los `aspect-ratio` y `border-radius` actuales. Dejar los SVGs como fallback está ok para el primer deploy.
- **WhatsApp:** el link usa `wa.me/000000000`. Poner el número real.
- **Mail/redes del footer:** `hola@laura.com`, Instagram → reemplazar.
- Nombre/apellido real de Laura (hoy solo "Laura").

## No tocar
Paleta, tipografías, el motivo del trazo, la jerarquía y el layout responsive. La accesibilidad ya viene resuelta en el mockup (focus visible, tap targets 52px, `prefers-reduced-motion`, labels en el form) → preservarla.

## Cómo arrancar en Claude Code
1. Poné este archivo en `_specs/laura-web.md` y el mockup en `reference/laura-arteterapia-mockup.html` dentro del repo.
2. Prompt inicial (idealmente en **Plan Mode**):
   > Leé `_specs/laura-web.md` y `reference/laura-arteterapia-mockup.html`. Proponé el plan para convertir el mockup en una app React + Vite componentizada según el spec, **sin cambiar diseño, paleta ni tipografía**. Cuando lo apruebe, implementá.
3. Revisás el plan, aprobás, y ejecuta.
