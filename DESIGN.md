# FriendlyTeaching.cl — Design Document

> Borrador del 2026-12-28, extraído del código (`src/app/globals.css`, `src/app/layout.tsx`, `src/components/ui/`).
> Las secciones 1 a 8 describen reglas vigentes. La sección 9 lista deuda y decisiones **sin resolver**.
> Si cambias un token o una regla, actualiza este archivo en el mismo commit.

## 1. Principios

1. **Inmersión.** Toda la UI visible de la plataforma va en inglés. Las traducciones de apoyo dentro de una lección son contenido, no UI.
2. **Editorial, no genérico.** Serif con carácter más sans humanista. Evitar Nunito y las sans redondeadas por defecto; Fredoka es la excepción, solo en superficies de juego.
3. **Una acción principal por pantalla.** El dashboard sirve para actuar hoy; el perfil, para revisar el progreso.
4. **Primero el teléfono.** Lo del estudiante se diseña a 360 px. Cada slide de Quick Lessons cabe sin scroll.
5. **El juego refuerza, no distrae.** El movimiento responde a algo que hizo el estudiante.

## 2. Superficies

Cada pantalla pertenece a una sola superficie. No mezclar sus componentes.

| Superficie | Dónde | Carácter | Tipografía | Base |
|---|---|---|---|---|
| **Platform** | Profesor, administración, auth | Clara, sobria, lavanda | Fraunces + Inter | `glass-card`, `ui/Button` |
| **Game** | Dashboard, perfil y Daily Practice del estudiante | Papel cuadriculado, botones que se hunden | Fredoka + Fraunces + Inter | `bg-grid`, `game-card`, `btn-game` |
| **FriendlyTales** | Lecciones de texto | Cine oscuro, dorado y magenta | Cinzel + Plus Jakarta Sans | `.theme-friendly-tales`, `.ft-*` |
| **FriendlyFlix** | Lecciones de video | Cine oscuro, magenta y amarillo | Cinzel + Plus Jakarta Sans | `.theme-friendly-flix`, `.ff-*` |
| **Friendlyrics** | Lecciones de música | Ciruela oscuro, azafrán | Fraunces + Inter | `.theme-friendlyrics`, `.fr-*` |

Para usar un tema, envuelve la raíz con su clase `.theme-*` y usa sus variables, no hex sueltos.

## 3. Color

### Platform

| Rol | Valor | Token |
|---|---|---|
| Texto de marca, títulos | `#5A3D7A` | `--ft-purple-text` |
| Texto normal | `#4A4A4A` | `--ft-dark` |
| Acento decorativo, bordes | `#C8A8DC` | `--ft-purple` |
| Acento medio | `#9B7CB8` | `--ft-purple-deep` |
| Fondo suave | `#F0E5FF` | `--ft-lavender` |
| Fondo de página | `--gradient-hero` | — |
| Rosa / amarillo / cian | `#FFB8D9` / `#FFF5C8` / `#B8E8E8` | `--ft-pink` / `--ft-yellow` / `--ft-cyan` |
| Fases Pre / While / Post | `#7EB8D8` / `#8DC8A0` / `#C8A8DC` | `--phase-*` |

### Game (todavía sin tokens)

| Rol | Valor |
|---|---|
| Primario / su borde inferior | `#845EC2` / `#6B4C9A` |
| Texto (ink) | `#4B3869` |
| Borde / borde hover | `#E5D9F2` / `#D0BDF4` |
| Fondo de acento / lienzo | `#F3EEFC` / `#F9F7FC` |
| Ember (acción principal) | `#F15A4A` / `#B83E2E` |
| Correcto / incorrecto | `#10B981` / `#F43F5E` |

### Contraste

WCAG AA pide 4.5:1 en texto normal y 3:1 en texto grande.

| Combinación | Ratio | Uso |
|---|---|---|
| `#5A3D7A` sobre blanco | 8.81 | Todo texto |
| Blanco sobre `#845EC2` | 4.82 | Todo texto |
| `#7A7387` sobre blanco | 4.54 | Texto secundario; es el límite |
| `#9B7CB8` sobre blanco, o a la inversa | 3.52 | Solo texto grande |
| Gris `#9CA3AF` sobre blanco | 2.54 | No usar para texto |
| Blanco sobre `#C8A8DC` | 2.08 | **No usar para texto** |

Sobre `#C8A8DC`, usar `#2D1B4E` (7.32). El color nunca comunica solo: correcto e incorrecto llevan también ícono o texto.

## 4. Tipografía

| Familia | Utilidad | Uso |
|---|---|---|
| Inter | `font-sans` | UI y cuerpo |
| Fraunces | `font-serif`, `font-editorial` | Títulos y textos destacados |
| Fredoka | `font-fun` | Solo superficie Game |
| Cinzel, Plus Jakarta Sans | Variables del tema | Solo Tales y Flix |

- Escala: `text-xs`, `sm`, `base`, `lg`, `xl`, `2xl`, `3xl`. Tamaños mayores, solo en portadas y resultados.
- En pantallas nuevas, mínimo `text-xs` (12 px).
- Los inputs se fuerzan a 16 px o más en móvil para evitar el zoom de iOS. No anular esa regla.
- No agregar fuentes ni pesos sin necesidad: las Google Fonts ya han roto builds de producción.

## 5. Layout y forma

| Elemento | Clases |
|---|---|
| Contenedor exterior (estudiante) | `p-3 sm:p-4 md:p-6` |
| Lienzo interior | `p-4 sm:p-5 md:p-8` |
| Tres estadísticas | `grid-cols-3 gap-2 sm:gap-3` |
| Botones de Platform, chips | `rounded-full` |
| Controles y filas | `rounded-xl` |
| Tarjetas | `rounded-2xl` |
| Paneles grandes | `rounded-3xl` |

- Barras de progreso: `w-full` dentro de un padre `flex-1`, nunca de ancho fijo.
- Objetivo táctil mínimo en pantallas nuevas: 44 × 44 px.
- **Tailwind v4:** escribir inline los gradientes de tres colores hex y los `grid-template-columns` que mezclan `fr` y `px`; como clases arbitrarias se rompen sin avisar.

## 6. Componentes

- **`ui/Button`** (Platform): `primary`, `secondary`, `ghost`, `danger`; tamaños `sm`, `md`, `lg`; incluye `loading`.
- **`btn-game`** (Game): variantes `--ghost`, `--emerald`, `--rose` y `--ember`. Máximo un `--ember` por pantalla.
- **`game-card`**: estados `--correct` y `--wrong`; `--tilt` solo si la tarjeta es interactiva.
- **`glass-card`**: usar `no-hover-lift` si no es interactiva.
- **`StudentGamifiedBoard`**: compartido por dashboard (`compact`) y perfil. Extender con sus slots, no duplicar.
- Toda pantalla con datos define cuatro estados: carga (`ui/Skeleton`), vacío, error y éxito.
- **Nunca mostrar éxito sin confirmar la respuesta del servidor.**

## 7. Movimiento

| Momento | Clase |
|---|---|
| Entra un ejercicio | `animate-ft-fade-in` |
| Respuesta correcta | `animate-ft-pop`, `animate-ft-float-up` |
| Respuesta incorrecta | `animate-ft-shake` |
| Misión completada | `animate-stamp` |
| Racha activa | `animate-flame` |

Duración normal: 100 a 450 ms; solo las celebraciones duran más. Toda animación nueva respeta `prefers-reduced-motion`.

## 8. Contenido de aprendizaje

- La posición de la respuesta correcta se reparte de forma equitativa; ninguna unidad supera el 50 % en una posición.
- El enunciado y las pistas nunca nombran la respuesta, su raíz ni un sinónimo que la delate.
- Las formas contraídas y completas valen igual, salvo que el ejercicio use `exactForm`.
- En Friendlistenings, Language Awareness enseña **una** estructura gramatical **o** un grupo de chunks, nunca ambos.
- Los nombres y voces de los audios deben variar entre lecciones.

## 9. Deuda y decisiones pendientes

### Deuda medida (2026-12-28)

| Hallazgo | Dato |
|---|---|
| Hex escritos a mano | `#5A3D7A` aparece unas 1.800 veces en `src/app` y `src/components` |
| Tokens casi sin uso | `var(--ft-…)` aparece en 3 archivos de `src` |
| Botones sin componente común | 1.273 `<button>` directos; `ui/Button` se menciona en 2 archivos |
| Texto muy pequeño | 1.104 usos de `text-[10px]` y 183 de `text-[9px]` |
| Foco de teclado | `focus-visible` aparece en 2 archivos |
| Movimiento reducido | `prefers-reduced-motion` aparece en 2 archivos; `globals.css` solo cubre `animate-flame` y `animate-stamp` |

### Por decidir

1. **¿Un solo morado primario?** Conviven `#5A3D7A`, `#845EC2` y `#9B7CB8`. Propuesta: `#845EC2` para acciones, `#5A3D7A` para texto y `#C8A8DC` solo decorativo.
2. **¿Tokens para Game?** Propuesta: `--game-*` en `globals.css`, y migrar cada pantalla cuando se toque por otro motivo.
3. **¿Subir el texto de 9 y 10 px?** Propuesta: empezar por las pantallas del estudiante.
4. **¿Friendlistenings y FriendlyWriting tendrán tema propio?** Falta definirlo.

## 10. Checklist para una pantalla nueva

- [ ] Pertenece a una sola superficie y usa sus componentes
- [ ] UI en inglés
- [ ] Funciona a 360 px sin scroll horizontal
- [ ] Una sola acción principal
- [ ] Contraste AA y foco de teclado visible
- [ ] Estados de carga, vacío, error y éxito
- [ ] Respeta `prefers-reduced-motion`
