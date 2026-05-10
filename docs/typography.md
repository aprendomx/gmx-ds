# Tipografía

El sistema tipográfico oficial se compone de dos familias complementarias.

## Patria

Tipografía display propietaria del Gobierno de México. Se aplica en títulos destacados, frases breves dentro de composiciones de texto, y en las firmas de Secretarías y Organismos.

**Pesos disponibles:** Light · Regular · Bold

**Sustituto open-source:** [Fraunces](https://fonts.google.com/specimen/Fraunces) — variable, todos los pesos.

```css
font-family: var(--gmx-font-display);
/* 'Patria', 'Fraunces', Georgia, serif */
```

## Noto Sans

Familia complementaria libre. Se utiliza en cuerpos de texto, documentación oficial y materiales de publicidad. En conjunto con Patria construye jerarquías claras y consistentes.

**Pesos disponibles:** Thin · ExtraLight · Light · Regular · Medium · SemiBold · Bold · ExtraBold · Black + cursivas para cada uno.

**Disponibilidad:** [Google Fonts — Noto Sans](https://fonts.google.com/noto/specimen/Noto+Sans).

```css
font-family: var(--gmx-font-body);
/* 'Noto Sans', system-ui, sans-serif */
```

## Jerarquía editorial estándar

| Nivel | Familia | Peso | Tamaño | Token |
|---|---|---|---|---|
| Display | Patria | Light | 88px | `--gmx-fs-5xl` |
| H1 | Patria | Bold | 64px | `--gmx-fs-4xl` |
| H2 | Patria | Bold | 48px | `--gmx-fs-3xl` |
| H3 | Patria | Regular | 36px | `--gmx-fs-2xl` |
| H4 | Patria | Regular | 28px | `--gmx-fs-xl` |
| Lead | Noto Sans | Light | 18px | `--gmx-fs-md` |
| Cuerpo | Noto Sans | Regular | 15px | `--gmx-fs-base` |
| Cita destacada | Noto Sans | Bold | 15px | `--gmx-fs-base` |
| Caption | Noto Sans | Regular | 13px | `--gmx-fs-sm` |
| Eyebrow | Mono | Regular | 11px caps | `--gmx-fs-xs` |

## Estilo editorial

```html
<h1 class="gmx-titulo gmx-titulo--display">Título destacado</h1>

<p class="gmx-cuerpo gmx-cuerpo--lead">
  Introducción en Patria Bold para enfatizar frases.
</p>

<p class="gmx-cuerpo">
  Cuerpo de texto en Noto Sans Regular para alta legibilidad.
</p>

<blockquote class="gmx-cuerpo" style="font-weight: 700;">
  "Cita destacada en Noto Sans Bold."
</blockquote>
```

## Carga de fuentes

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:wght@300;400;700&family=Noto+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&display=swap" rel="stylesheet">
```
