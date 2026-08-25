# ejemplo-landing-venta-casas

Ejemplo de landing publicitaria para venta de casas. Demo premium (SPA), no un marketplace.

## Tecnologías

| Capa | Stack |
| --- | --- |
| App | React 19, TypeScript, Vite |
| Estilos | Tailwind CSS |
| Rutas | React Router |
| Scroll y motion | Lenis, GSAP + ScrollTrigger |
| UI puntual | Framer Motion (visor de galería), Lucide React |
| Formularios | React Hook Form, Zod |

## Local

```bash
npm install
npm run dev
```

Build de producción: `npm run build` (salida en `dist/`).

## Vercel

El repo ya incluye `vercel.json` (build de Vite + rewrite SPA para React Router).

1. En [vercel.com/new](https://vercel.com/new) importa el repo `ejemplo-landing-venta-casas`.
2. Framework: **Vite** (se detecta solo).
3. Build command: `npm run build`
4. Output: `dist`
5. Deploy.

Tras el primer deploy, `/propiedades`, `/nosotros` y `/contacto` deben abrir directo (sin 404 al recargar).
