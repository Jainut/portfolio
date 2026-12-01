# Portfólio · Henrique Gonçalves

Portfólio pessoal em português e inglês, com projetos, atividade no GitHub, tecnologias e currículo para download.

**Stack:** Astro, Tailwind CSS v4, GSAP + Lenis, astro-icon (Phosphor e Simple Icons).

## Rodar localmente

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # gera o site estático em dist/
```

## Onde editar

| O quê | Arquivo |
|---|---|
| Cores e fontes | `src/styles/global.css` (bloco `@theme`) |
| Links, trajetória, "Agora" e tecnologias | `src/data/site.ts` |
| Textos da interface (PT e EN) | `src/data/i18n.ts` |
| Projetos em português | `src/content/projetos/*.md` |
| Projetos em inglês | `src/content/projects/*.md` (mesmo nome de arquivo) |
| Retrato do GitHub (usado quando a API não responde) | `src/data/github.json` |
| Animações | `src/scripts/motion.ts` |

Para adicionar um projeto, crie um `.md` em `src/content/projetos/` copiando o cabeçalho de um existente e, se quiser a versão em inglês, um arquivo com o mesmo nome em `src/content/projects/`.

## Atividade no GitHub

A seção mostra o retrato salvo em `src/data/github.json` e, no navegador, atualiza com dados ao vivo da API do GitHub (repositórios e linguagens) e da [github-contributions-api](https://github.com/grubersjoe/github-contributions-api) (contribuições).

## Currículo

Os PDFs ficam em `public/` e aparecem no botão "Baixar currículo" (PT na versão em português, EN na versão em inglês).
Para editar, altere os textos em `cv/gerar.py`, rode `python3 cv/gerar.py` (precisa de Playwright e Chrome) e copie os PDFs gerados para `public/`.

## Deploy

Importe o repositório na Vercel ou no Cloudflare Pages com o preset Astro. Depois, troque `site` em `astro.config.mjs` pela URL final.
