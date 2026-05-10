# Contribuir a gmx-ds

Gracias por tu interés en mejorar este sistema de diseño. Este documento describe el proceso para contribuir.

## Antes de contribuir

Este es un proyecto comunitario que traduce la guía oficial del Gobierno de México a un sistema técnico. Cualquier cambio debe respetar los lineamientos de la Guía de Identidad Gráfica V1.24.

**No aceptamos:**
- Variaciones cromáticas fuera de la paleta institucional
- Modificaciones al imagotipo, Escudo Nacional o Joven Mexicana
- Reproducciones de archivos oficiales (deben solicitarse a la Dirección de Imagen)

**Sí aceptamos:**
- Correcciones de errores en tokens o CSS
- Mejoras de accesibilidad (contraste, navegación por teclado, ARIA)
- Nuevos componentes derivados de la guía oficial
- Mejoras a la documentación
- Traducciones (inglés, lenguas indígenas de México)
- Compatibilidad con más herramientas (Style Dictionary, Adobe XD, etc.)

## Proceso

1. Abre un Issue describiendo tu propuesta antes de invertir tiempo en código
2. Forkea el repositorio
3. Crea una rama descriptiva: `git checkout -b feat/componente-tarjeta`
4. Haz tus cambios siguiendo las convenciones existentes
5. Verifica que `docs/index.html` se renderice correctamente
6. Abre un Pull Request con descripción clara

## Convenciones

### Commits
Usa [Conventional Commits](https://www.conventionalcommits.org/es/v1.0.0/):
- `feat:` nueva funcionalidad
- `fix:` corrección de bug
- `docs:` cambios en documentación
- `style:` formato, sin cambios de lógica
- `refactor:` cambios de código sin afectar comportamiento
- `chore:` mantenimiento general

### CSS
- Prefijo `--gmx-` para todas las custom properties
- Prefijo `gmx-` para todas las clases
- Modificadores con doble guion: `.gmx-pleca--guinda`
- Sin `!important` salvo casos justificados

### Documentación
- Spanish primero, English como mejora bienvenida
- Ejemplos de código completos y funcionales
- Captura de pantalla cuando aplique

## Reportar problemas

Para reportar bugs o sugerir mejoras, [abre un Issue](https://github.com/aprendomx/gmx-ds/issues/new) con:
- Descripción clara
- Pasos para reproducir (si es bug)
- Comportamiento esperado vs. actual
- Navegador / OS si es relevante

## Código de conducta

Sé respetuoso. Cualquier discusión debe centrarse en el contenido técnico y de diseño, no en personas. No se tolera lenguaje discriminatorio.
