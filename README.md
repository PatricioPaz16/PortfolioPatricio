# Portfolio de Patricio Paz

Página única en Angular 21 y Tailwind CSS, en español e inglés. El idioma inicial sale del navegador.

```bash
npm install
npm start      # http://localhost:4200
npm test
npm run build  # dist/front-base/browser
```

## Cambiar el contenido

Todos los textos y proyectos están en `src/app/content.ts`.

## Agregar fotos a un proyecto freelance

1. Guardá las imágenes en `public/projects/` (mejor en `.webp`, de hasta 1600 px de ancho).
2. En `src/app/content.ts`, sumala a `photos` del proyecto: `{ file: 'vitalcer-4.webp', caption: { es: '...', en: '...' } }`.
3. Reiniciá `npm start` para que tome los archivos nuevos.

Las miniaturas entran de a tres por fila y se abren en grande al tocarlas. Un proyecto sin `photos` muestra solo su dibujo.

## Dibujos

Cada proyecto freelance usa `public/drawings/<id>.svg`, con el mismo `id` que en `content.ts`.

## Actualizar el CV

Reemplazá `public/Patricio-Paz-CV-ES.pdf` y `public/Patricio-Paz-CV-EN.pdf` sin cambiarles el nombre. Cada idioma de la web descarga el suyo. El código fuente está en `cv/`.
