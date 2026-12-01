---
titulo: "Tool Tracking System"
---

## Context

Project developed during the SENAI technical course to track tool checkouts and returns in an industrial storeroom, replacing manual logging.

## Solution

Workers identify themselves with an **NFC** badge. The read is sent to the back-end via **MQTT**, stored in **PostgreSQL** and shown on a real-time dashboard with **Socket.IO**. The API was built with **Node.js/Express** and **Prisma**, with **JWT** authentication and three access roles: storekeeper, operator and administrator.

A standalone version with **SQLite** was also packaged as a single executable, so it runs without a database server.
