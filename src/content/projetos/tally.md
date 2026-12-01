---
titulo: "Tally"
ano: 2026
ordem: 4
stack: ["JavaScript", "Supabase", "Node.js", "Baileys"]
cor: "#a78bfa"
visual: "contador"
imagem: "tally.jpg"
---

## Contexto

Placar compartilhado para registrar contagens em grupo, como gols, dias de treino ou qualquer outra métrica definida pelo usuário.

## Solução

Cada participante tem um contador com ranking, total e líder atualizados em tempo real. Os dados ficam no **Supabase**, com escritas agrupadas por *debounce* para reduzir o número de requisições. Os registros também podem ser feitos por um bot de WhatsApp desenvolvido com **Baileys**.
