---
version: 1
name: kiney web2 — Showroom
description: >-
  Web de un creador de setups, PC gaming y periféricos. Su mesa real es el producto: una foto
  interactiva con puntos que abren la ficha de cada objeto y su botón "Ver en Amazon". Fondo casi
  negro, un solo acento ámbar sacado de la luz de su habitación y violeta solo como luz ambiental.
  Referencias de la skill design-md: nvidia (un acento saturado, rejilla de ingeniería, etiquetas
  técnicas) y dji (fotografía de producto como escaparate, botones píldora de un color).

colors:
  bg: "#09080b"
  surface: "#121016"
  surface-2: "#1a1720"
  line: "rgba(244, 239, 233, 0.08)"
  line-strong: "rgba(244, 239, 233, 0.16)"
  text: "#f4efe9"
  muted: "#a39dab"
  dim: "#6f6977"
  amber: "#ffb057"      # único acento: CTA principal, puntos del setup, foco, barras de datos
  amber-ink: "#1a1006"  # texto sobre ámbar
  violet: "#8b5cf6"     # solo resplandores de fondo; nunca texto ni botones

typography:
  display: "Inter Tight 700, tracking -0.045em, line-height 0.95"
  headline: "Inter Tight 700, clamp(2rem, 4.4vw, 3.5rem), tracking -0.04em"
  body: "Inter 400, 17px, tracking -0.011em"
  label: "JetBrains Mono 500, 11–12px, mayúsculas, tracking 0.08em (eyebrows, cifras, numeración 01 /)"

radius: { sm: 10px, card: 18px, frame: 28px, pill: 999px }
motion:
  ease-out: "cubic-bezier(0.23, 1, 0.32, 1)"
  entrada: "portada escalonada 90 ms; secciones aparecen 16 px + opacidad al entrar"
  press: "scale(0.97) en :active, 160 ms"
  reduced-motion: "solo opacidad; sin latido en los puntos"
---

# Reglas

1. **Una acción ámbar por pantalla.** El resto de botones son píldoras de cristal (`btn-ghost`).
2. **El setup manda.** La foto interactiva aparece en la portada y en /setup. Cada punto agrupa las
   filas de la hoja con el mismo `x,y`. En móvil la foto se recorta a 4:3,4 centrada en la mesa y
   la ficha sale debajo; los chips debajo de la foto son la alternativa accesible a los puntos.
3. **Nada de precios.** Amazon solo permite precios que vengan de su API y estén actualizados.
   Cada producto lleva "Ver en Amazon" (`rel="sponsored noopener"`, nueva pestaña) y, si hay,
   una frase propia de por qué lo uso. Si el visitante está en América se usa `enlace_latam`.
4. **Secciones numeradas** con eyebrow mono `01 / Nombre` y titular grande; una idea por sección.
5. **Cifras en grande** (Inter Tight) con su etiqueta mono debajo, separadas por filetes de 1 px.
6. **Hover solo con ratón** (`@media (hover: hover) and (pointer: fine)`). Sin `transition: all`.
