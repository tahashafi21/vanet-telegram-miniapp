# Neverest Daily Study Report — React

React 19 + Vite 8 version of the Neverest Telegram study-report app. It uses the official Liquid Glass WebGL2 engine and builds to a static `dist/` directory for GitHub Pages.

```bash
npm install
npm run dev
npm run build
npm run preview
```

The existing Persian/Jalali report workflow, draft storage, lesson rows, canvas preview, JPEG download/share and Telegram Mini App support remain in the compatibility module while React owns the app mount and Liquid Glass controls. Liquid Glass is MIT licensed; see `src/components/liquid-glass/LICENSE`.
