# gmx-ds — contexto para Claude Code

Este archivo provee contexto a Claude (Anthropic) cuando se trabaja con este repositorio en Claude Code o cualquier herramienta que lo lea automáticamente.

## Sobre el proyecto

`gmx-ds` es un design system derivado de la **Guía de Identidad Gráfica del Gobierno de México 2024–2030 (V1.24)**. Contiene:

- Tokens CSS para los 8 colores institucionales + escala de grises
- Componentes base (imagotipo, pleca, textura)
- Tokens en formato W3C, Tailwind preset y Tokens Studio para Figma
- Documentación interactiva en `docs/index.html`

## Reglas para asistencia con código

Cuando ayudes a modificar este sistema:

1. **No inventes colores fuera de la paleta**. Solo los 8 primarios (`--gmx-guinda`, `--gmx-guinda-oscuro`, `--gmx-verde`, `--gmx-verde-oscuro`, `--gmx-oro`, `--gmx-arena`, `--gmx-negro`, `--gmx-gris`) más la escala de grises.

2. **Mantén el prefijo `gmx-`** en todas las clases CSS y `--gmx-` en custom properties.

3. **No reproduzcas los archivos oficiales**. El Escudo Nacional, imagotipo, Joven Mexicana y textura son propiedad del Gobierno y deben venir de la Dirección de Imagen. En código solo dejamos placeholders (`background: var(--gmx-escudo-url)`).

4. **La línea dorada (`#a57f2c`) es exclusiva APF**. No la uses como divisor genérico en ejemplos para terceros.

5. **Tipografía**: Patria (propietaria) → fallback Fraunces. Noto Sans para body. Nunca propongas Arial, Helvetica, Inter como sustitutos institucionales.

6. **Sustento legal**: Art. 2° y 6° de la Ley sobre el Escudo, la Bandera y el Himno Nacional.

## Estructura

```
src/tokens/        Variables CSS por categoría
src/components/    Componentes reutilizables
tokens/            Design tokens en JSON (W3C, Figma, Tailwind)
docs/              Documentación (markdown + HTML interactivo)
examples/          Implementaciones de referencia
```

## Convenciones de commits

Conventional Commits en español:
- `feat: agregar componente tarjeta`
- `fix: corregir contraste en pleca verde`
- `docs: actualizar guía de tipografía`
- `chore: actualizar dependencias`

## Lo que está fuera de alcance

- Generar archivos del imagotipo, escudo o Joven Mexicana
- Modificar la paleta institucional
- Cambiar la jerarquía Gobierno → Secretaría → Organismo
- Crear variantes "creativas" del logotipo

Cuando un usuario pida algo que viole estas reglas, explícale por qué y sugiere la alternativa apegada al lineamiento.
