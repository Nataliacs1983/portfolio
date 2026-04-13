# Portfolio · Natalia Cecilia Sigifredo

Portfolio profesional con React + Vite, diseño pastel minimalista, responsive y listo para Vercel.

## Cómo correr

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # producción
```

## Agregar tu foto

1. Copiá tu foto a `public/foto.jpg`
2. En `src/components/Hero.jsx`, reemplazá el bloque `photoPlaceholder` con:
   `<img src="/foto.jpg" alt="Natalia Sigifredo" />`

## Agregar proyectos

Editá el array `proyectos` en `src/data/portfolioData.js`.

## Deploy Vercel

1. Subir a GitHub
2. En vercel.com → New Project → importar repo
3. Framework: Vite (auto-detectado)
4. El `vercel.json` ya está configurado.

## Requisitos cumplidos

- Componentes (Header, Hero, SobreMi, Tecnologias, Proyecto, ListaProyectos, Footer)
- Props reutilizables (Proyecto recibe todos sus datos por props)
- useState (darkMode, filtros, expand tarjetas, palabra animada)
- onClick (toggle tema, filtros, expandir descripción)
- Renderizado dinámico de proyectos con .map()
- Responsive (mobile-first con CSS Grid y media queries)
- Bonus: Dark mode, filtro por tecnologías, animaciones, scroll suave, deploy Vercel
