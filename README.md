# Card-Deck Workspace (Microland Campus Build Challenge)

A modular React + Vite web application built for the Microland Campus Build Challenge. It uses browser `localStorage` for refresh-safe persistence and calls an LLM at runtime with automatic provider fallback.

## Features
- **Modular Card-Deck UI:** 5-screen tab layout so each team member owns one independent module file.
- **Persistent Data:** Records and chat history are saved in browser `localStorage` and survive page refreshes.
- **Runtime LLM Integration:** Multi-turn AI chat box and one-click dataset summarization using OpenAI-compatible API endpoints.
- **Automatic Fallback:** Tries **Gemini** first and falls back to **Groq** if the primary request fails or hits a rate limit.

## Tech Stack
- **Frontend:** React + Vite
- **Linter:** Oxlint
- **Storage:** Browser `localStorage`
- **LLM Providers:** Google Gemini API (primary), Groq API (backup)

## How to Install & Run
1. Clone the repository:
   ```bash
   git clone <YOUR_REPO_URL>
   cd card-deck
