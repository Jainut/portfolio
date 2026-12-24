---
titulo: "Projeto Monitoramento NOC"
ano: 2026
ordem: 1
stack: ["Docker", "Docker Compose", "Prometheus", "Grafana", "Alertmanager", "Python", "PromQL"]
cor: "#34d399"
visual: "monitoramento"
imagem: "nodeexporter-dashboard.png"
links:
  - { label: "Código", url: "https://github.com/Jainut/noc-monitoring-stack" }
---

## Contexto

Aplicação para monitoramento de métricas do computador (Consumo de CPU, RAM, Armazenamento, Tráfego na Rede)

## Solução

O **Prometheus** coleta métricas internas do host via **Node Exporter** e testa a disponibilidade externa (HTTP e ICMP) com o **Blackbox Exporter**. Os dados são exibidos em tempo real no **Grafana** e avaliados por regras em **PromQL** para quatro cenários: indisponibilidade de alvo, falha externa, pico de CPU e uso crítico de memória. Quando ocorre um incidente, o **Alertmanager** agrupa e envia o evento via webhook para um serviço em **Python**, que registra logs estruturados de disparo e resolução (`FIRING` e `RESOLVED`).

Toda a infraestrutura foi empacotada e orquestrada com **Docker Compose** (*Monitoring as Code*), com provisionamento automático de datasources para execução isolada e reproduzível.
