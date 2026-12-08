import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Cada proyecto es un archivo .md en src/content/proyectos/
const proyectos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/proyectos' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      date: z.coerce.date(),
      // Opcional: texto que sustituye al año, p. ej. "2023 — 2026" si el proyecto se ha renovado
      period: z.string().optional(),
      // Opcional: etiqueta de la tarjeta. Si falta, se muestra "Cliente real" o "Proyecto propio"
      kind: z.string().optional(),
      tags: z.array(z.string()).default([]),
      cover: image().optional(),
      gallery: z
        .array(z.object({ src: image(), caption: z.string().optional() }))
        .default([]),
      url: z.string().url().optional(),
      repo: z.string().url().optional(),
      role: z.string().optional(),
      client: z.string().optional(),
      status: z.string().optional(),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
    }),
});

export const collections = { proyectos };
