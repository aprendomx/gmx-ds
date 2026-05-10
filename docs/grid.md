# Sistema modular y retículas

El sistema dimensional del Gobierno de México se basa en una unidad modular **X** que se calcula proporcionalmente al formato. Cada aplicación (editorial, pleca publicitaria, redes sociales) tiene su propia subdivisión.

## Retícula editorial

Para portadas, libros y publicaciones impresas:

```
1. Dividir la altura del formato entre 10 = unidad X
2. Una unidad X = área de protección
3. Resto del formato = bloques de contenido
```

```css
.documento-editorial {
  --x: calc(100vh / 10);
  padding: var(--x); /* área de protección */
}
```

## Retícula de plecas publicitarias

### Formato vertical

```
Altura total / 10 = X
X / 5 = Y

Distribución:
- 9X     → área de arte
- 5Y     → área de créditos (firmas institucionales)
- 1Y     → área de legales
```

### Formato horizontal

```
Altura total / 10 = X
X / 5 = Y

Distribución:
- Resto  → área de arte
- 8Y     → área de créditos
- 1Y     → área de legales
```

## Área de protección del imagotipo

Se define alrededor del imagotipo tomando como base la proporción de la letra **"O"** de la palabra "México". Esta unidad establece:

- Espacio libre de elementos de diseño (márgenes mínimos)
- Espacio mínimo respecto a otras identidades en convivencia

## Espaciado discreto

Para uso en componentes y layouts no editoriales:

| Token | Valor | Uso recomendado |
|---|---|---|
| `--gmx-space-1` | 4px | Microajustes |
| `--gmx-space-2` | 8px | Espaciado interno mínimo |
| `--gmx-space-3` | 12px | Padding de botones, inputs |
| `--gmx-space-4` | 16px | Espacio entre elementos |
| `--gmx-space-5` | 24px | Separación de secciones cortas |
| `--gmx-space-6` | 32px | Padding de tarjetas |
| `--gmx-space-7` | 48px | Separación entre módulos |
| `--gmx-space-8` | 64px | Márgenes de secciones |
| `--gmx-space-9` | 96px | Padding de hero |
| `--gmx-space-10` | 128px | Márgenes generosos |
