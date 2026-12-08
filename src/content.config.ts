import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const proyectos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/proyectos' }),
  schema: z.object({
    titulo: z.string(),
    cliente: z.string(),
    resumen: z.string(),
    categoria: z.enum(['Sitio web', 'Sistema', 'Integración']),
    anio: z.number(),
    tecnologias: z.array(z.string()),
    resultado: z.string().optional(),
    url: z.string().url().optional(),
    repo: z.string().url().optional(),
    color: z.string().default('#ff6a3d'),
    orden: z.number().default(99),
  }),
});

export const collections = { proyectos };
