# Migration prompt: TanStack Start (Vite) → Next.js App Router

Copy everything below the line into a fresh agent session rooted at this repo.

---

## Task

Migrate this repository from **TanStack Start 1.168 + TanStack Router + Vite 8** to **Next.js 15 (App Router, React 19)**. The visual output, routes, copy, and SEO metadata must be byte-for-byte equivalent where possible. This is a framework swap, not a redesign: do not restyle, rename, or "improve" any component while migrating.

## What this project actually is

It is **not** a client-only React SPA. It is an SSR app with file-based routing, server route handlers, and a custom Cloudflare-style `fetch` server entry. Account for that: the hard part of this migration is the server plumbing, not the components.

Current stack:
- React 19.2, TypeScript 5.8 strict (`exactOptionalPropertyTypes`, `noUncheckedIndexedAccess`, `noPropertyAccessFromIndexSignature` all on)
- TanStack Router file routes in `src/routes/`, generated into `src/routeTree.gen.ts`
- TanStack Start server entry `src/server.ts`, start instance `src/start.ts`
- TanStack Query 5 (one `QueryClient` per request, created in `src/router.tsx`)
- Tailwind CSS 4 via `@tailwindcss/vite`, single stylesheet `src/styles.css`, shadcn/ui (`components.json`) with ~40 Radix primitives in `src/components/ui/`
- framer-motion 14, lenis (smooth scroll), recharts, embla, sonner, vaul, react-hook-form + zod
- Google Gemini chat backend under `src/chat/`, exposed at `POST /api/chat`
- Vitest 4 + jsdom + Testing Library, tests in `src/test/`
- Deployed to Cloudflare (`.wrangler/deploy` present, `nitro` beta devDependency)

## Route inventory (must all exist at the same URLs)

From `src/routes/`:

| Current file | URL |
| --- | --- |
| `__root.tsx` | root shell (html/head/body, providers) |
| `index.tsx` | `/` |
| `ai-gpu-server.tsx` | `/ai-gpu-server` |
| `edge-datacenters.tsx` | `/edge-datacenters` |
| `login.tsx` | `/login` (`robots: noindex`) |
| `dashboard.tsx` | `/dashboard` (client-side demo auth, uses `useNavigate`) |
| `services.data-migration.tsx` | `/services/data-migration` |
| `services.managed-services.tsx` | `/services/managed-services` |
| `services.network-operations.tsx` | `/services/network-operations` |
| `services.remote-hands.tsx` | `/services/remote-hands` |
| `services.security-audits.tsx` | `/services/security-audits` |
| `services.server-monitoring.tsx` | `/services/server-monitoring` |
| `services.soc-as-a-service.tsx` | `/services/soc-as-a-service` |
| `solutions.cloud-migration.tsx` | `/solutions/cloud-migration` |
| `solutions.cyber-security.tsx` | `/solutions/cyber-security` |
| `api.chat.ts` | `POST /api/chat` |

Target layout: `app/page.tsx`, `app/ai-gpu-server/page.tsx`, `app/services/<slug>/page.tsx`, `app/solutions/<slug>/page.tsx`, `app/api/chat/route.ts`, plus `app/layout.tsx`, `app/not-found.tsx`, `app/error.tsx`.

## Required mappings

**Root shell** — `__root.tsx` becomes `app/layout.tsx`:
- Its `shellComponent` already renders `<html lang="en" suppressHydrationWarning>` / `<head>` / `<body>`; port that directly.
- `HeadContent`/`Scripts` disappear — Next injects those.
- The pre-hydration `DOM_PATCH_SCRIPT` from `src/lib/dom-patch.ts` (tolerates Google Translate wrapping text nodes in `<font>`) **must still run before React hydrates**. Use `next/script` with `strategy="beforeInteractive"`, or an inline `<script dangerouslySetInnerHTML>` inside `<head>`. Verify in the built output that it is present and ordered first — losing it reintroduces hydration crashes on translated pages.
- `notFoundComponent` → `app/not-found.tsx`; `errorComponent` → `app/error.tsx` (a client component; `reset` maps across, `router.invalidate()` becomes `router.refresh()`).
- `QueryClientProvider` + `SmoothScroll` move into a `"use client"` providers component rendered inside `<body>`. Keep one `QueryClient` per request: create it with `useState(() => new QueryClient())` in that client provider — never at module scope.
- `import appCss from "../styles.css?url"` and the `<link rel="stylesheet">` go away; `import "./styles.css"` in `app/layout.tsx` instead.
- Keep the Google Fonts `preconnect` + stylesheet links and the `/netforchoice-logo-dark.svg` favicon exactly as they are, either via `metadata.icons`/`<link>` or raw tags.

**Per-route metadata** — every page route exports a `head()` with `meta` + `links`. Convert each to a Next `export const metadata: Metadata` (or `generateMetadata`) preserving every field: `title`, `description`, `og:title`, `og:description`, `og:type`, `twitter:card`, `rel="canonical"`, and `robots: noindex` on `/login`. Root-level `og:site_name`, `charSet`, and `viewport` go to `app/layout.tsx` (`viewport` must be the separate `export const viewport` — Next 15 warns otherwise). Diff the rendered `<head>` of every route before and after; do not let a single tag drop.

**`/api/chat`** — `src/routes/api.chat.ts` currently does:
```ts
server: { handlers: { POST: ({ request }) => handleChat(request, getRequestIP()) } }
```
Becomes `app/api/chat/route.ts` exporting `export async function POST(request: Request)`. `getRequestIP()` from `@tanstack/react-start/server` has no Next equivalent — replace it with a helper that reads the header named by `CHAT_IP_HEADER` from `next/headers`, falling back to `x-forwarded-for`'s first entry then `x-real-ip`. Keep `src/chat/handler.server.ts` and its `Response` construction untouched. Set `export const runtime` to match the deploy target and `export const dynamic = "force-dynamic"`.

**Client boundaries** — the entire site is animation-heavy. Add `"use client"` to every component using hooks, framer-motion, lenis, recharts, embla, sonner, vaul, react-hook-form, or Radix. Put the directive at the top of the leaf component files and the `src/components/sections/*` modules, and keep page files as server components that compose them where that works. Do not blanket-mark `app/layout.tsx` as a client component. `src/components/sections/*/…Sections.tsx` barrels re-export many components — marking the barrel client-only drags everything with it, so prefer directives on the individual files.

**`src/start.ts`** — `createStart`, `createCsrfMiddleware`, `createMiddleware` have no Next equivalent:
- The error middleware that renders `src/lib/error-page.ts` on uncaught server errors → `app/error.tsx` + `app/global-error.tsx`, plus a try/catch in the chat route.
- The CSRF middleware protected server functions. There are no TanStack server functions after migration, but `/api/chat` is still state-changing: enforce an `Origin` check against `CHAT_ORIGIN` inside the route handler (or `middleware.ts`) so the protection is not silently lost.

**`src/server.ts`** — delete it, but carry over the two behaviours it documents:
1. The h3-swallowed-500 workaround is TanStack-specific and can go.
2. **Never compress a response body or set `content-encoding`** anywhere in the Next app — hosting compresses at the edge, and double encoding renders garbled output. Preserve this as a comment in the chat route.

**Build scripts** — `scripts/index-chat.mjs` builds `src/chat/index.generated.json` and runs as `predev`/`prebuild`/`pretest`. It boots a Vite dev server and uses `ssrLoadModule` to read the same section modules the pages import (so image imports resolve). Next removes Vite. Either keep `vite` as a devDependency purely for this script (lowest risk — do this first), or port it to `tsx`/`jiti` with an `@/*` alias and a stub loader for image imports. The generated JSON must stay identical; diff it.

**Config files**
- `vite.config.ts` → delete. Its dev-only `loadEnv` re-read hack (prefixes `GEMINI_`, `CHAT_`, `DAILY_CHAT_LIMIT`, `UPSTASH_`) is unnecessary — Next reloads `.env.local` itself. Keep `.env.example` unchanged.
- `tsconfig.json` → keep every strict flag and the `@/*` path alias. Change `moduleResolution` to `bundler`, drop `allowImportingTsExtensions` and `types: ["vite/client", …]`, add `next-env.d.ts`, `.next/types`, and the Next plugin. Expect `noUncheckedIndexedAccess` and `exactOptionalPropertyTypes` to surface real errors in migrated code — fix them properly, do not relax the flags.
- Tailwind 4: replace `@tailwindcss/vite` with `@tailwindcss/postcss` and a `postcss.config.mjs`. `src/styles.css` keeps its `@import "tailwindcss"` and theme block as is; confirm `tw-animate-css` and `@fontsource-variable/google-sans-flex` still load.
- `components.json` aliases must keep resolving so future `shadcn add` works.
- `eslint.config.js`: drop `eslint-plugin-react-refresh`, add `eslint-config-next`, keep prettier integration and `.prettierrc`/`.prettierignore` byte-identical.
- `vitest.config.ts`: keep Vitest (do not move to Jest). Keep the `@` alias and jsdom setup. `src/test/app-routing.test.tsx` asserts against the TanStack router — rewrite it to assert the Next route files/metadata exist instead. `chat.test.ts`, `gemini.test.ts`, `server-plans.test.ts` should pass unchanged; if one fails, the migration broke something — fix the app, not the test.
- Delete `src/routeTree.gen.ts`, `src/router.tsx`, `src/start.ts`, `src/server.ts`, and `@tanstack/react-router` / `@tanstack/react-start` / `@tanstack/router-plugin` / `nitro` / `vite-tsconfig-paths` / `@vitejs/plugin-react` from dependencies. Keep `@tanstack/react-query`.
- `.gitignore`: add `.next/`, `next-env.d.ts`; drop `.tanstack`.

**Navigation** — replace every `@tanstack/react-router` import across `src/`:
- `<Link to="/x">` → `next/link` `<Link href="/x">`
- `useNavigate()` → `useRouter()` from `next/navigation`; `navigate({ to })` → `router.push(to)`
- `Route.useRouteContext()` → props or a client context
- `scrollRestoration: true` is Next's default; verify anchor/hash scrolling still works alongside lenis (`src/components/SmoothScroll.tsx`) — lenis and Next's scroll restoration can fight, so test in-page anchor links on `/` and `/ai-gpu-server`.

**Deployment** — `.wrangler/deploy` indicates Cloudflare. Next on Cloudflare needs `@opennextjs/cloudflare`, not plain `wrangler deploy`. Set that up, or, if the target is switching to Node/Vercel, say so explicitly in your summary rather than leaving a half-configured deploy.

## Project rules to respect (`AGENTS.md`)

- GPU compute catalog data and pricing calculations stay in a browser-safe module shared by the selector and its tests, so displayed prices and calculated totals stay consistent.
- GPU server choices and supplemental benefits/reviews stay in focused section modules, so the GPU page remains an ordered composition of sections.
- Screenshot-derived edge facility content stays in a browser-safe data module, with ordered sections rendered from a separate section module.

Moving files is fine; collapsing these modules into page components is not. Note that "browser-safe" now also means "safe to import from a server component" — a `"use client"` directive on a data module would break that, so keep data modules directive-free and put the directive on the components.

## Order of work

1. Scaffold Next 15 alongside the current app (`app/`, `next.config.ts`, PostCSS, tsconfig) without deleting anything.
2. Port `app/layout.tsx` (shell, DOM patch script, providers, fonts, global CSS) and get `/` rendering.
3. Port `/api/chat` with the IP + origin helpers; run `src/test/chat.test.ts` and `gemini.test.ts`.
4. Port pages in this order: `/`, `/ai-gpu-server`, `/edge-datacenters`, the seven `/services/*`, the two `/solutions/*`, `/login`, `/dashboard`.
5. Sweep `src/` for remaining `@tanstack/react-router` imports; add `"use client"` where needed.
6. Port `not-found` / `error` / `global-error`, then the chat index script.
7. Delete Vite/TanStack-Start files and dependencies; fix lint and types.
8. Configure Cloudflare via OpenNext (or state the chosen alternative).

## Definition of done

- `npm run build` succeeds with zero type errors and no relaxed tsconfig flags.
- `npm run lint` clean.
- `npm test` passes; only `app-routing.test.tsx` was rewritten, and it still asserts every URL in the table above.
- Every route in the table renders, and its rendered `<head>` matches the pre-migration output tag for tag (paste the before/after `<head>` diff for at least `/`, `/ai-gpu-server`, and `/login` in your summary).
- `POST /api/chat` returns the same responses, including rate limiting (`DAILY_CHAT_LIMIT`, Upstash) and the IP resolution path.
- No hydration warnings in the console on `/` and `/ai-gpu-server`, including with Google Translate active.
- No response body is compressed anywhere in app code.
- `src/chat/index.generated.json` is unchanged.

## Constraints

- Do not change copy, colors, spacing, component APIs, or the design system.
- Do not add a state manager, a CMS, an ORM, or new UI dependencies.
- Do not convert Vitest to Jest.
- Do not use `next/image` as a drop-in replacement for existing `<img>`/SVG usage in this pass; that is a separate optimization.
- If something cannot be preserved, stop and report it rather than silently dropping it. Report what is left out and why.
