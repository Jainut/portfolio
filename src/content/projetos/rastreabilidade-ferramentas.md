---
titulo: "Rastreabilidade de Ferramentas"
ano: 2026
ordem: 1
stack: ["React", "Node.js", "PostgreSQL", "Prisma", "Socket.IO", "MQTT"]
cor: "#ff7a3d"
visual: "ferramentas"
imagem: "gof.jpg"
links:
  - { label: "Demo", url: "https://jainut.github.io/GOF_Interface/" }
  - { label: "API", url: "https://github.com/Jainut/GOF_API" }
  - { label: "Interface", url: "https://github.com/Jainut/GOF_Interface" }
---

## Contexto

Projeto desenvolvido no curso técnico do SENAI para controlar o empréstimo e a devolução de ferramentas em um almoxarifado industrial, substituindo o registro manual.

## Solução

O operador se identifica com um crachá **NFC**. A leitura é enviada ao back-end via **MQTT**, registrada no **PostgreSQL** e exibida no painel em tempo real com **Socket.IO**. A API foi desenvolvida em **Node.js/Express** com **Prisma**, autenticação **JWT** e três perfis de acesso: almoxarife, operador e administrador.

Também foi gerada uma versão standalone com **SQLite**, empacotada em um executável, para uso sem servidor de banco de dados.
