# Cómo subir esta estructura a github.com/aprendomx/gmx-ds

Esta carpeta contiene el repositorio listo para hacer push. Sigue estos pasos.

## Si el repositorio aprendomx/gmx-ds aún NO existe en GitHub

1. Crea el repo vacío desde la UI de GitHub: https://github.com/new
   - Owner: `aprendomx`
   - Nombre: `gmx-ds`
   - Visibilidad: pública (recomendado para que el CDN de jsDelivr funcione)
   - **No** inicialices con README, .gitignore ni LICENSE (ya están aquí).

2. Desde tu terminal, dentro de esta carpeta:

```bash
cd gmx-ds
git init
git add .
git commit -m "feat: estructura inicial del design system v1.24"
git branch -M main
git remote add origin git@github.com:aprendomx/gmx-ds.git
git push -u origin main
```

## Si el repositorio YA existe en GitHub (con archivos previos)

1. Clónalo en otra carpeta primero para no perder nada:

```bash
git clone git@github.com:aprendomx/gmx-ds.git gmx-ds-existing
```

2. Copia los archivos relevantes que quieras conservar a esta nueva estructura.

3. Reemplaza el contenido o crea una rama nueva:

```bash
cd gmx-ds-existing
git checkout -b feat/design-system-v1.24
# Copia todos los archivos de esta carpeta encima
git add .
git commit -m "feat: estructura completa del design system v1.24"
git push -u origin feat/design-system-v1.24
```

Luego abres un PR en GitHub.

## Activar GitHub Pages

Una vez subido el código:

1. Ve a `Settings` → `Pages` en el repo.
2. En "Build and deployment", selecciona **Source: GitHub Actions**.
3. El workflow `.github/workflows/pages.yml` se ejecutará automáticamente y publicará el contenido de `docs/` en https://aprendomx.github.io/gmx-ds.

## Habilitar el CDN

jsDelivr funciona automáticamente para repos públicos. Sin configurar nada adicional, podrás importar los archivos así:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/aprendomx/gmx-ds@main/src/css/tokens.css">
```

Para usar versiones congeladas (recomendado en producción):

```bash
git tag -a v1.24.0 -m "Versión inicial alineada con la guía V1.24"
git push --tags
```

Después podrás referenciarlo así:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/aprendomx/gmx-ds@v1.24.0/src/css/tokens.css">
```

## Publicar en npm (opcional, más adelante)

Cuando quieras publicarlo como paquete:

```bash
# Login en npm (solo la primera vez)
npm login

# Publicar bajo el scope @aprendomx
npm publish --access public
```

Asegúrate de haber bumpeado la versión en `package.json` antes de publicar.

## Estructura final del repo

```
gmx-ds/
├── .github/workflows/pages.yml    ← Deploy automático a GitHub Pages
├── src/
│   ├── tokens/                    ← JSON tokens (fuente de verdad)
│   ├── css/                       ← CSS variables y componentes
│   └── scss/                      ← Sass partials
├── docs/index.html                ← Sitio de documentación interactivo
├── assets/images/                 ← Placeholders (oficiales no incluidos)
├── README.md                      ← Doc principal
├── DESIGN_SYSTEM.md               ← Spec condensada del sistema
├── CLAUDE.md                      ← Contexto para Claude Code / IA
├── CONTRIBUTING.md                ← Guía de contribución
├── CHANGELOG.md                   ← Registro de cambios
├── LICENSE                        ← MIT + aviso de atribución
├── package.json                   ← Metadatos para npm
└── .gitignore
```

Tras el push, tu repo quedará con todo lo necesario para empezar a usarlo en proyectos reales y para que otros lo consuman vía CDN o npm.
