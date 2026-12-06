# bloqui.github.io

Landing page de [bloqui](https://bloqui.github.io), la app Android que cuelga o silencia las llamadas spam antes de que timbren. Está hecha con [Astro](https://astro.build), en español (`/`) e inglés (`/en/`), y se publica sola en GitHub Pages.

## Desarrollo

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # genera dist/
npm run check      # revisa tipos
npm run links      # revisa enlaces internos de dist/
```

Requiere Node 22 o más nuevo (`.nvmrc` fija el 24, igual que las Actions).

## Estructura

| Qué | Dónde |
| --- | --- |
| Textos en español e inglés | `src/i18n/es.ts`, `src/i18n/en.ts` |
| Secciones de la página | `src/components/Landing.astro` |
| Mascota (geometría del manual de marca) | `src/components/Mascot.astro` |
| Tokens de color, claro y oscuro | `src/styles/global.css` |
| Última versión del APK | `src/lib/release.ts` |
| Capturas de la app | `public/screens/` |
| Imágenes para redes | `public/og-es.png`, `public/og-en.png` (se regeneran con `npm run og`, requiere Chrome) |

## GitHub Actions

| Workflow | Cuándo corre | Qué hace |
| --- | --- | --- |
| `deploy.yml` | push a `main`, release publicada, editada o borrada, aviso `apk-publicado` o a mano | Revisa tipos, compila y publica en Pages |
| `ci.yml` | cada pull request a `main` | Revisa tipos, compila y busca enlaces rotos |
| `dependabot.yml` | cada semana | Abre PRs para actualizar dependencias y acciones |

En **Settings → Pages**, la fuente debe ser **GitHub Actions**.

## Publicar una versión del APK

El botón de descarga lee en el build la última release de este repo que traiga un `.apk`. Sin release, muestra "Próximamente".

```bash
gh release create v1.0.0 bloqui-1.0.0.apk -R bloqui/bloqui.github.io --title "bloqui 1.0.0" --notes "Primera versión"
```

Publicar la release dispara `deploy.yml`, y en uno o dos minutos la página muestra la versión y el tamaño nuevos. El enlace estable a la última versión es `https://github.com/bloqui/bloqui.github.io/releases/latest`.

## Privacidad del sitio

Sin cookies, analítica ni rastreadores; las fuentes (Inter Tight y JetBrains Mono) se sirven desde el mismo sitio.
