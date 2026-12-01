# Portfolio · Agustín Escalante

Web estática hecha con [Astro](https://astro.build). Una sola página (proyectos, experiencia, tecnologías, sobre mí y contacto) y una página de detalle para cada proyecto.

**Web publicada:** [agustinescalante.vercel.app](https://agustinescalante.vercel.app) · Se despliega sola en Vercel con cada cambio en la rama `main`.

## Trabajar en local

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera la carpeta dist/
```

## Dónde se cambia cada cosa

| Qué | Archivo |
| --- | --- |
| Email, teléfono, WhatsApp, GitHub, LinkedIn, "Disponible para trabajar" | `src/config.ts` |
| Experiencia, formación y tecnologías | `src/data/cv.ts` |
| Proyectos | `src/content/proyectos/*.md` |
| Foto | `src/assets/foto.jpg` |
| CV descargable | `public/cv-agustin-escalante.pdf` |
| Colores | variables al principio de `src/styles/global.css` |

## Añadir un proyecto nuevo

1. Guarda una captura (idealmente 1440×900) en `src/assets/projects/mi-proyecto.png`.
2. Crea `src/content/proyectos/mi-proyecto.md`:

```md
---
title: Nombre del proyecto
summary: Una frase que lo explique.
date: 2027-01-15
tags: [Astro, WordPress]
cover: ../../assets/projects/mi-proyecto.png
url: https://la-web-publicada.com          # opcional
repo: https://github.com/AgustinEscalanteRojo/mi-proyecto   # opcional
client: Nombre del cliente                 # opcional
role: Diseño y desarrollo                  # opcional
status: En producción                      # opcional (etiqueta sobre la imagen)
featured: true                             # opcional: lo pone el primero
draft: false                               # true para ocultarlo
---

## El reto
...

## Lo que hice
...
```

La URL del proyecto será `/proyectos/mi-proyecto`. Si no pones `cover`, sale una tarjeta con las iniciales.

## Formulario de contacto

- Sin configurar: el formulario abre WhatsApp con el mensaje ya escrito.
- Para recibirlo por email: entra en https://web3forms.com, escribe tu email, copia la *Access Key* y pégala en `web3formsKey` dentro de `src/config.ts`.

## Publicar (gratis)

1. Sube esta carpeta a un repositorio de GitHub (por ejemplo `portfolio`).
2. **Vercel** → *Add New Project* → importa el repositorio (detecta Astro solo). O **Netlify**: build `npm run build`, publish `dist`.
3. Cambia `site` en `astro.config.mjs` y la línea `Sitemap:` de `public/robots.txt` por la URL final.

Cada vez que hagas `git push`, la web se actualiza sola.
