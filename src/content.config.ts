import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Sin Date: admite años negativos y fechas de las que solo se conoce el año.
const fecha = z.object({
  anio: z.number().int(),
  mes: z.number().int().min(1).max(12).optional(),
  dia: z.number().int().min(1).max(31).optional(),
});

// El id de cada entrada es el nombre del archivo.
const guerras = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/guerras' }),
  schema: z.object({
    titulo: z.string(),
    inicio: fecha,
    fin: fecha,
    paises: z.array(z.string()).min(1),
    publicada: z.boolean().default(false),
  }),
});

const fuentes = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/fuentes' }),
  schema: z.object({
    tipo: z.enum(['articulo', 'libro', 'informe', 'archivo', 'prensa']),
    autores: z.array(z.string()).min(1),
    titulo: z.string(),
    anio: z.number().int().optional(),
    url: z.url().optional(),
    licencia: z.string().optional(),
    lectura: z.enum(['sin-leer', 'parcial', 'completa']),
  }),
});

export const collections = { guerras, fuentes };
