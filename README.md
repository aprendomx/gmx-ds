# gmx-ds · Gobierno de México Design System

> Sistema de diseño no-oficial derivado de la **Guía de Identidad Gráfica del Gobierno de México 2024–2030 (V1.24)**. Tokens, componentes y guías listas para implementar en sitios `gob.mx`, materiales de difusión y aplicaciones de la Administración Pública Federal.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Version](https://img.shields.io/badge/version-1.24.0-9b2247.svg)](./CHANGELOG.md)
[![Identidad](https://img.shields.io/badge/identidad-2024--2030-611232.svg)](https://www.gob.mx)

---

## ¿Qué es esto?

Una traducción técnica de la guía gráfica oficial del nuevo Gobierno de México a un sistema de diseño consumible por desarrolladores: variables CSS, design tokens en formato W3C, configuración para Tailwind, y documentación interactiva.

**Importante:** Este repositorio es un esfuerzo independiente para facilitar la implementación digital. Los archivos definitivos del imagotipo, Escudo Nacional, Joven Mexicana y textura oficial deben solicitarse a la Dirección de Imagen — no se incluyen aquí.

## Instalación

### Vía CSS directo (recomendado para sitios WordPress/`gob.mx`)

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/aprendomx/gmx-ds@latest/src/gmx-ds.css">
```

### Vía clonación

```bash
git clone https://github.com/aprendomx/gmx-ds.git
cd gmx-ds
# Importa src/gmx-ds.css o módulos individuales
```

### Vía npm (si publicas el paquete)

```bash
npm install gmx-ds
```

```js
import 'gmx-ds/src/gmx-ds.css';
```

## Uso rápido

```html
<!DOCTYPE html>
<html lang="es">
<head>
  <link rel="stylesheet" href="src/gmx-ds.css">
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans:wght@300;400;600;700&display=swap" rel="stylesheet">
</head>
<body>
  <div class="gmx-pleca gmx-pleca--guinda">
    <h1 class="gmx-titulo">Programa de Bienestar</h1>
  </div>
</body>
</html>
```

## Documentación

- [📘 Documentación interactiva (HTML)](./docs/index.html) — abre en tu navegador
- [🎨 Colores institucionales](./docs/colors.md)
- [🔤 Tipografía](./docs/typography.md)
- [📐 Sistema modular y retículas](./docs/grid.md)
- [🧩 Componentes](./docs/components.md)
- [📋 Lineamientos generales](./docs/guidelines.md)

## Estructura del repositorio

```
gmx-ds/
├── docs/                    Documentación navegable
│   ├── index.html          Design system interactivo completo
│   ├── colors.md
│   ├── typography.md
│   ├── components.md
│   ├── grid.md
│   └── guidelines.md
├── src/                     Código fuente
│   ├── tokens/             Variables CSS por categoría
│   │   ├── colors.css
│   │   ├── typography.css
│   │   └── spacing.css
│   ├── components/         Componentes CSS
│   │   ├── imagotipo.css
│   │   ├── pleca.css
│   │   └── textura.css
│   └── gmx-ds.css          Bundle completo
├── tokens/                  Design tokens en múltiples formatos
│   ├── tokens.json         Formato W3C Design Tokens
│   ├── tailwind.preset.js  Preset para Tailwind
│   └── figma-tokens.json   Compatible con Tokens Studio para Figma
└── examples/                Ejemplos de uso
    ├── basic.html
    ├── pleca-publicidad.html
    └── back-evento.html
```

## Paleta institucional

| Token | Hex | Pantone | Uso |
|---|---|---|---|
| `--gmx-guinda` | `#9b2247` | 7420 C | Color institucional principal |
| `--gmx-guinda-oscuro` | `#611232` | 7421 C | Títulos, plecas, acentos |
| `--gmx-verde` | `#1e5b4f` | 626 C | Variante institucional |
| `--gmx-verde-oscuro` | `#002f2a` | 627 C | Fondos profundos |
| `--gmx-oro` | `#a57f2c` | 1255 C | Línea divisoria APF · acento |
| `--gmx-arena` | `#e6d194` | 7402 C | Fondo claro suave |
| `--gmx-negro` | `#161a1d` | Neutral Black C | Texto, fondos oscuros |
| `--gmx-gris` | `#98989a` | Cool Gray 7 C | Apoyo neutral |

## Tipografía

- **Patria** — Familia oficial propietaria del Gobierno (Light, Regular, Bold). Para títulos. Sustituto open-source: [Fraunces](https://fonts.google.com/specimen/Fraunces).
- **Noto Sans** — Familia complementaria libre (9 pesos + cursivas). Para cuerpo de texto. [Disponible en Google Fonts](https://fonts.google.com/noto/specimen/Noto+Sans).

## Lineamientos clave

✅ Solo paleta institucional aprobada
✅ Línea dorada exclusiva para uso APF
✅ Imagotipo siempre con su área de protección (letra "O" como módulo)
✅ Convivencia jerárquica: Gobierno → Secretaría → Organismo
❌ Nunca distorsionar, recolorar o reconstruir el imagotipo
❌ Nunca aplicar a una tinta en medios digitales o cuatricromía
❌ La Joven Mexicana y archivos oficiales deben solicitarse a Dirección de Imagen

Documentación completa: [`docs/guidelines.md`](./docs/guidelines.md)

## Compatibilidad

- **WordPress / WordOps** — Importa `src/gmx-ds.css` en `style.css` del tema o vía Custom CSS.
- **React / Vue / Svelte** — Importa el CSS en el entry point de la app.
- **Tailwind CSS** — Usa el preset en `tokens/tailwind.preset.js`.
- **Figma** — Importa `tokens/figma-tokens.json` con el plugin Tokens Studio.

## Contribuir

Lee [`CONTRIBUTING.md`](./CONTRIBUTING.md) antes de abrir un PR. Aceptamos correcciones, mejoras de accesibilidad y nuevos componentes derivados de la guía oficial. Los cambios deben respetar siempre el lineamiento de la Dirección de Imagen.

## Sustento legal

El diseño aplicado se apega a los Artículos 2° y 6° de la Ley sobre el Escudo, la Bandera y el Himno Nacional de los Estados Unidos Mexicanos.

## Licencia

[MIT](./LICENSE) — el código de este repositorio se libera bajo MIT. Los activos gráficos oficiales del Gobierno de México (Escudo Nacional, imagotipo, Joven Mexicana, textura) **NO** se incluyen en este repositorio y su uso está regulado por la Dirección de Imagen.

---

Mantenido por [@aprendomx](https://github.com/aprendomx) · Versión derivada de la Guía V1.24 · 2024–2030
