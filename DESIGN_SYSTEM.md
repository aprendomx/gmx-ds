# Design System · Gobierno de México 2024–2030

Sistema de identidad institucional V1.24 derivado de la Guía Oficial. Úsalo como contexto base en cualquier prompt para mantener consistencia visual.

## Contexto de uso
Diseño institucional de la Administración Pública Federal mexicana. Tono sobrio, editorial, jerárquico. Apegado a Art. 2° y 6° de la Ley sobre el Escudo, la Bandera y el Himno Nacional.

## Paleta cromática

### Primarios
- **Guinda** `#9b2247` · Pantone 7420 C · CMYK 29/98/59/18 — Color institucional principal
- **Guinda oscuro** `#611232` · Pantone 7421 C · CMYK 42/96/56/48 — Títulos, plecas
- **Verde** `#1e5b4f` · Pantone 626 C · CMYK 83/39/65/37
- **Verde oscuro** `#002f2a` · Pantone 627 C · CMYK 87/51/67/68
- **Oro** `#a57f2c` · Pantone 1255 C · CMYK 32/46/100/10 — Acento, línea divisoria APF

### Secundarios
- **Arena** `#e6d194` · Pantone 7402 C · CMYK 10/14/48/0
- **Negro** `#161a1d` · Pantone Neutral Black C · CMYK 77/68/63/76
- **Gris** `#98989a` · Pantone Cool Gray 7 C · CMYK 43/35/34/01

### Escala de grises (para escala de grises únicamente)
- Negro 70% `#4D4D4D` · Negro 50% `#808080` · Negro 20% `#CCCCCC`

## Tipografía

- **Patria** (display, propietaria del Gobierno) — Light, Regular, Bold. Para títulos destacados, frases breves, firmas de Secretarías. Sustitutos open-source aceptables: Fraunces, DM Serif Text, Roboto Slab.
- **Noto Sans** (body, Google Fonts) — 9 pesos Thin a Black + cursivas. Para cuerpo de texto, documentación oficial, publicidad.

## Sistema modular

### Retícula editorial (portadas, libros)
Altura del formato dividida en 10 módulos iguales = unidad **X**. Una unidad X define el área de protección.

### Retícula de plecas publicitarias
- Vertical: altura dividida en 10 = X. X dividida en 5 = **Y**. Pleca de créditos = 5Y, pleca de legales = 1Y.
- Horizontal: misma fórmula. Pleca de créditos = 8Y, pleca de legales = 1Y.

### Área de protección del imagotipo
Letra "O" de "México" como unidad de medida de margen alrededor del imagotipo y entre identidades.

## Componentes clave

### Imagotipo Gobierno de México
- Horizontal: Escudo Nacional a la izquierda + "Gobierno de" (Patria Regular) sobre "México" (Patria Bold guinda)
- Vertical: wordmark arriba, escudo abajo
- Sobre fondos oscuros: wordmark blanco, escudo en oro
- A una tinta solo para alto contraste (sin Joven Mexicana). Prohibido en digital y cuatricromía.

### Imagotipos de Secretarías (22 firmas oficiales)
Patria Bold para el nombre + Noto Sans descriptivo + Escudo Nacional. Catálogo: Agricultura, Bienestar, Buen Gobierno, Comunicaciones, Cultura, Ciencia y Tecnología, Defensa, Desarrollo Territorial, Economía, Educación, Función Pública, Salud, Trabajo, Turismo, Relaciones Exteriores, Seguridad, Mujeres, Energía, Gobernación, Hacienda, Marina, Medio Ambiente.

### Convivencia de identidades
- Gobierno de México siempre con Escudo a la izquierda en horizontal
- Secretarías a la derecha SIN escudo, separadas por línea dorada
- Múltiples Secretarías en orden alfabético
- Línea dorada de uso EXCLUSIVO APF
- Alineación al renglón "éxico" como referencia tipográfica

### Textura oficial
Patrón modular de formas curvas tipo gota/hoja que conserva simetría al duplicarse. Combinaciones autorizadas:
- Fondo Guinda oscuro #611232 + degradado Guinda #9b2247 al 50% → 0%
- Fondo Verde oscuro #002f2a + degradado Verde #1e5b4f al 50% → 0%
- Fondo Oro #a57f2c + degradado Arena #e6d194 al 20% → 0%
- Fondo Blanco + degradado Gris #98989a al 20% → 0% (45° diagonal)

### Joven Mexicana
Ilustración oficial. Una sola aparición por material. Solo sobre los 8 colores institucionales. Nunca tocar el borde inferior. Archivo proporcionado por la Dirección de Imagen — está prohibido recrearla.

## Reglas absolutas

1. Solo paleta institucional aprobada
2. Nunca distorsionar, rotar, recolorar o reconstruir el imagotipo
3. Línea dorada exclusiva de la APF
4. Archivos oficiales solicitados a Dirección de Imagen, no generados
5. Una tinta nunca en digital ni cuatricromía
6. Investidura de la Joven Mexicana siempre preservada
7. Jerarquía Gobierno → Secretaría → Organismo siempre respetada

## Tokens CSS listos

```css
:root {
  --gm-guinda: #9b2247;
  --gm-guinda-oscuro: #611232;
  --gm-verde: #1e5b4f;
  --gm-verde-oscuro: #002f2a;
  --gm-oro: #a57f2c;
  --gm-arena: #e6d194;
  --gm-negro: #161a1d;
  --gm-gris: #98989a;
  --gm-gris-70: #4d4d4d;
  --gm-gris-50: #808080;
  --gm-gris-20: #cccccc;

  --gm-font-display: 'Patria', 'Fraunces', Georgia, serif;
  --gm-font-body: 'Noto Sans', system-ui, sans-serif;

  --gm-line-dorada: 2px solid var(--gm-oro);
}
```
