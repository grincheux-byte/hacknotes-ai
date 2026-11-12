# hacknotes-ai

Petit projet perso : un carnet de notes pour pentests, avec un résumé
automatique des notes via un LLM (Grok). Pas encore en prod, juste pour moi.

## Stack

- Node.js + Express
- SQLite (en mémoire pour l'instant)
- API Grok (xAI) pour le résumé automatique

## Lancer le projet

    cp .env.example .env
    # renseigner GROK_API_KEY dans .env
    npm install
    npm start

L'app tourne sur `http://localhost:3000`.

## Endpoints

- `GET  /health` — healthcheck
- `GET  /api/notes` — liste des notes
- `POST /api/notes` — crée une note et déclenche le résumé IA

## TODO

- [ ] Persistance SQLite sur disque
- [ ] Auth basique
- [ ] Export Markdown

## Licence

MIT
