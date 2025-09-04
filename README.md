# Live Collaborative AI Editor (React)


A minimal demo showing a live-collaborative editor (TipTap + Y.js), a right-hand AI chat, selection-based AI toolbar with preview/confirm, and an optional agent that performs web search (Tavily) and inserts summaries into the editor.


https://github.com/ (create your own repo with these files)


## Quick Start


```bash
# 1) Create project folder and install deps
npm create vite@latest live-collab-ai-editor -- --template react
cd live-collab-ai-editor
# replace files with the ones in this repo
npm i


# 2) Copy environment
cp .env.example .env
# Fill in keys as needed (OpenAI or OpenRouter; optional Tavily)


# 3) Tailwind build is already configured. Run dev:
npm run dev
```


Open http://localhost:5173 and open the same URL in another browser tab/device to see live collaboration (using the public Y.js demo websocket). Use the chat, select text to invoke the toolbar, preview AI edits, and confirm to apply.


## Environment Variables


- `VITE_ROOM_ID` – collaboration room name.
- `VITE_COLLAB_WS` – y-websocket endpoint. The default `wss://demos.yjs.dev` works for demos but not for production.
- `VITE_OPENAI_API_KEY` & `VITE_OPENAI_MODEL` – OpenAI chat completions.
- `VITE_OPENROUTER_API_KEY` & `VITE_OPENROUTER_MODEL` – OpenRouter fallback.
- `VITE_TAVILY_API_KEY` – for the bonus web-search agent.


## Deploy (Vercel / Netlify)


- **Vercel**: Import the repo → Framework Preset: *Vite* → Add the same `.env` vars in *Project Settings → Environment Variables* → Deploy.
- **Netlify**: New site from Git → Build command: `npm run build` → Publish directory: `dist` → Add *Environment variables* in Site settings → Deploy.


## Notes


- The public Y.js WS server is for demos only. For serious testing, run your own: `npx y-websocket --port 1234` then set `VITE_COLLAB_WS=wss://your-domain/ws`.
- If no AI keys are set, the app uses a simple mock response so you can still test UI flows.
- The chat supports a fenced block syntax ````REPLACE```` to replace the whole editor content in one shot.
- The floating toolbar supports *Shorten*, *Lengthen*, *Fix Grammar*, and *Convert → Table* modes out of the box.
- The Agent triggers when your prompt includes phrases like "find latest news" or "web search"; it calls Tavily then summarizes with your AI backend.


## License


MIT – for demo purposes.