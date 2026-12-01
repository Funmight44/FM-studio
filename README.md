# FM STUDIO

A responsive creative studio website built with React, Vite, React Router, GSAP ScrollTrigger, and Lucide icons.

## Development

```sh
npm install
npm run dev
```

## Production build

```sh
npm run build
npm run preview
```

## Pages

- `/` â€” Home
- `/about` â€” Studio and values
- `/animations` â€” Motion studies
- `/projects` â€” Selected work
- `/contact` â€” Contact form

The shared route table lives in `src/route.jsx`. `netlify.toml` configures the Vite build and SPA fallback for direct route access. The contact form performs browser validation and provides an inline confirmation; connect its submit handler to a form service or backend to receive submissions.

GSAP contexts clean up their ScrollTriggers when a page unmounts. The site disables GSAP entrance effects for visitors who request reduced motion, while CSS keeps hover effects brief and preserves visible content.
