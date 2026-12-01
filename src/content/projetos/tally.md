---
titulo: "Tally"
ano: 2026
ordem: 4
stack: ["Node.js", "Baileys", "Supabase", "PostgreSQL", "Render"]
cor: "#a78bfa"
visual: "contador"
imagem: "tally.jpg"
links:
  - { label: "Código", url: "https://github.com/Jainut/tally" }
  - { label: "Bot", url: "https://github.com/Jainut/tally/tree/main/bot" }
---

## Contexto

Placar compartilhado para registrar contagens em grupo, como gols da pelada ou dias de treino. Os pontos podem ser lançados pelo site ou direto no grupo do WhatsApp.

## Solução

O site mostra ranking, total e líder, e sincroniza com o banco a cada 15 segundos. O bot de WhatsApp, em **Node.js** com **Baileys**, interpreta comandos como `!gol @pessoa`, `!menos` e `!placar` e responde no próprio grupo.

Os pontos são somados direto no **Supabase (PostgreSQL)** por uma função SQL, o que evita perda de dados quando o site e o bot registram ao mesmo tempo. O bot roda no **Render**, com um endpoint de status para monitoramento.
