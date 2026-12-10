import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Cada projeto é um arquivo .md em src/content/projetos/
const projetos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projetos' }),
  schema: z.object({
    titulo: z.string(),
    ano: z.number(),
    ordem: z.number(), // ordem na home (1 = primeiro, ocupa a largura toda)
    stack: z.array(z.string()),
    cor: z.string(), // cor de destaque do projeto (hex)
    visual: z.enum(['ferramentas', 'contador', 'sinal', 'chat', 'tabela', 'voz', 'revisao', 'monitoramento']), // desenho da capa
    imagem: z.string().optional(), // print real em public/img/ (substitui o mock da capa)
    // links de código/demo; deixe vazio se o projeto não tiver repositório público
    links: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
  }),
});

// Versão em inglês: mesmo nome de arquivo da pasta projetos/, só com o texto traduzido.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({ titulo: z.string().optional() }),
});

export const collections = { projetos, projects };
