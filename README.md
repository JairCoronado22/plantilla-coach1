# Valeria Soto — Personal Brand Strategist

Landing page frontend inspirada en sitios editoriales modernos de consultoría y marca personal. El diseño es original y usa React + TypeScript + Tailwind CSS + Vite.

## Ejecutar en VS Code

1. Abre esta carpeta en VS Code.
2. Confirma que `package.json` esté en la carpeta raíz.
3. Abre Terminal y ejecuta:

```bash
npm install
npm run dev
```

4. Abre la URL que muestre Vite (normalmente `http://localhost:5173`).

## Build de producción

```bash
npm run build
npm run preview
```

## Netlify

El archivo `netlify.toml` ya está configurado:
- Build command: `npm run build`
- Publish directory: `dist`

## Dónde editar la información

La mayoría de textos, servicios, estadísticas y artículos están en:

`src/data/site.ts`

El diseño y las secciones principales están en:

`src/App.tsx`

Los estilos globales están en:

`src/index.css`

## Imágenes

Las fotografías incluidas se descargaron de Unsplash y son usadas como material de demostración. Antes de entregar el proyecto a un cliente real, conviene reemplazar la foto principal por fotografías propias del profesional.

Créditos de referencia fotográfica:
- Hero: alex starnes — Unsplash (`PK_t0Lrh7MM`)
- Brand identity desk: Patrik Michalicka — Unsplash (`r3iAqHb7JWs`)
- Idea/light bulb: Diego PH — Unsplash (`fIq0tET6llw`)
- Business book: Austin Distel — Unsplash (`VwsuhJ9uee4`)
- Neon sign: Austin Chan — Unsplash (`ukzHlkoz1IE`)
- Laptop: Christin Hume — Unsplash (`Hcfwew744z4`)
- Mobile website: Ben Kolde — Unsplash (`Ajcipx1VDXI`)

## Subir a GitHub

```bash
git init
git add .
git commit -m "Primera versión landing de marca personal"
git branch -M main
git remote add origin URL_DE_TU_REPOSITORIO
git push -u origin main
```

Cambios futuros:

```bash
git add .
git commit -m "Actualización de la landing"
git push origin main
```


## Nota de compatibilidad Tailwind
Las opacidades de color usan la sintaxis arbitraria de Tailwind 3.4 (por ejemplo `bg-white/[0.12]`) para evitar errores de `@apply`.
