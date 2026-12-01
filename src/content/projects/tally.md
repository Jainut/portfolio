---
---

## Context

Shared scoreboard for group counts, such as goals, workout days or any other metric defined by the user.

## Solution

Each participant has a counter with ranking, total and leader updated in real time. Data is stored in **Supabase**, with debounced writes to reduce the number of requests. Entries can also be logged through a WhatsApp bot built with **Baileys**.
