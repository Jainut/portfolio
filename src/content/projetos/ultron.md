---
titulo: "Ultron"
ano: 2026
ordem: 2
stack: ["TypeScript", "Node.js", "Python", "Whisper", "Ollama"]
cor: "#ff4d4d"
visual: "voz"
imagem: "ultron.jpg"
links:
  - { label: "Código", url: "https://github.com/Jainut/Ultron_Assistant" }
---

## Contexto

Assistente de voz pessoal que roda localmente, sem depender de serviços em nuvem (Roda modelo local).

## Solução

Reconhecimento de fala com **Whisper**, interpretação de comandos com um LLM local via **Ollama**, síntese de voz com **Kokoro** e controle de dispositivos residenciais, com uma interface em tempo real para acompanhar cada etapa.

Os comandos também podem ser enviados pelo terminal, reaproveitando a instância em execução sem recarregar os modelos.
