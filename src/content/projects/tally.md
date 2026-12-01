---
titulo: "Tally"
---

## Context

Shared scoreboard for group counts, such as pickup soccer goals or workout days. Points can be logged from the website or directly in a WhatsApp group.

## Solution

The website shows ranking, total and leader, and syncs with the database every 15 seconds. The WhatsApp bot, built with **Node.js** and **Baileys**, parses commands such as `!gol @person`, `!menos` and `!placar` and replies in the group.

Points are added directly in **Supabase (PostgreSQL)** through a SQL function, which prevents lost updates when the website and the bot write at the same time. The bot runs on **Render**, with a status endpoint for monitoring.
