# NetForChoice Data Centers

Marketing site for NetForChoice's AI-ready data center, colocation, and GPU infrastructure.

## Development

You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
```

## Ask Xeno

Use Node.js 22 and npm. For a new checkout, copy `.env.example` to `.env.local` only if that file does not exist. Set `GEMINI_API_KEY` privately on the server, keep `GEMINI_MODEL=gemini-3.5-flash-lite`, and restart `npm run dev`. Never prefix secrets with `VITE_`. Local replies work without a key.

Deploy the TanStack Start server and client together. Set runtime secrets through the host, keep streaming enabled for `POST /api/chat`, and avoid logging request bodies or headers. The production server requires `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`. Local development defaults to memory. Set `CHAT_ORIGIN` to the exact public origin without a trailing slash if it differs from `https://www.netforchoice.com`. Set `CHAT_IP_HEADER` only behind a trusted proxy that overwrites that header with a single verified IP. The default `DAILY_CHAT_LIMIT` is 1000.

The [Gemini Interactions API](https://ai.google.dev/gemini-api/docs/interactions) runs with storage and automatic continuation disabled. Only visible text is streamed. Opaque thought steps for the last two exchanges are looked up server-side using a digest of the visitor and message pair. Eligible first-question answers use a separate provider- and model-specific cache. Both expire after 24 hours. The previous answer namespace is never read. Never clear the shared rate-limit keys during a migration.

`npm run dev`, `npm run build`, and `npm test` regenerate the local search index. Use `npm run index:chat` before standalone type checks on a fresh checkout. Tests intercept Gemini HTTP requests. To check live usage after configuring a key, ask a fresh service question and review server-side `xeno` records with source `gemini`. Missing counts are logged as null. Exclude local and cache records from model usage averages.

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS
