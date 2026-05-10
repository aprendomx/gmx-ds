# Componentes

## Imagotipo

Composición de "Gobierno de México" + Escudo Nacional. El archivo oficial del Escudo debe solicitarse a la Dirección de Imagen.

### Horizontal (predeterminado)

```html
<div class="gmx-imagotipo">
  <div class="gmx-imagotipo__escudo"></div>
  <div class="gmx-imagotipo__wordmark">
    <span class="gmx-imagotipo__top">Gobierno de</span>
    <span class="gmx-imagotipo__bottom">México</span>
  </div>
</div>
```

### Vertical

```html
<div class="gmx-imagotipo gmx-imagotipo--vertical">
  <div class="gmx-imagotipo__escudo"></div>
  <div class="gmx-imagotipo__wordmark">
    <span class="gmx-imagotipo__top">Gobierno de</span>
    <span class="gmx-imagotipo__bottom">México</span>
  </div>
</div>
```

### Sobre fondos oscuros

```html
<div class="gmx-imagotipo gmx-imagotipo--dark">...</div>
```

## Pleca publicitaria

```html
<div class="gmx-pleca">
  <div class="gmx-pleca__creditos">
    <div class="gmx-imagotipo">...</div>
    <div class="gmx-pleca__divisor"></div>
    <div class="gmx-firma-secretaria">
      <span class="gmx-firma-secretaria__nombre">Bienestar</span>
      <span class="gmx-firma-secretaria__descriptor">Secretaría de Bienestar</span>
    </div>
  </div>
  <div class="gmx-pleca__legales">Texto legal aquí</div>
</div>
```

### Variantes cromáticas

- `.gmx-pleca` (predeterminado: blanco con borde guinda oscuro)
- `.gmx-pleca--guinda` (fondo Guinda oscuro)
- `.gmx-pleca--verde` (fondo Verde oscuro)
- `.gmx-pleca--oro` (borde inferior Oro)

## Convivencia de imagotipos

### Horizontal · Gobierno + Secretaría

```html
<div class="gmx-pleca__creditos">
  <div class="gmx-imagotipo">...</div>
  <div class="gmx-pleca__divisor"></div>
  <div class="gmx-firma-secretaria">...</div>
</div>
```

**Reglas:**
- El imagotipo del Gobierno de México siempre lleva Escudo Nacional
- Las Secretarías se colocan SIN escudo, a la derecha
- Línea dorada (`--gmx-oro`) como divisor
- Si hay múltiples Secretarías, en orden alfabético

### Vertical

Mismas reglas pero distribuido en eje Y, con líneas doradas horizontales como divisores.

## Textura oficial

```html
<div class="gmx-textura gmx-textura--guinda">
  <!-- contenido -->
</div>
```

Variantes: `--guinda`, `--verde`, `--oro`, `--blanco`.

## Catálogo de Secretarías

Las 22 firmas institucionales de la APF — el archivo oficial debe proveerlo la Dirección de Imagen:

Agricultura · Bienestar · Buen Gobierno · Comunicaciones · Cultura · Ciencia y Tecnología · Defensa · Desarrollo Territorial · Economía · Educación · Energía · Función Pública · Gobernación · Hacienda · Marina · Medio Ambiente · Mujeres · Relaciones Exteriores · Salud · Seguridad · Trabajo · Turismo

Estructura tipográfica común:
- Nombre central en **Patria Bold**
- Descriptor debajo en **Noto Sans Regular**
- Escudo Nacional a la izquierda (horizontal) o abajo (vertical)
