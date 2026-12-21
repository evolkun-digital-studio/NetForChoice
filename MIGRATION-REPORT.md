# Next.js migration verification

Next.js 15.5.31 / React 19 App Router migration. Strict TypeScript flags remain enabled. No component styling or copy was intentionally changed. GPU pricing and edge content remain in browser-safe data modules.

## Checks

- Production Next build, lint, strict types, 48 Vitest tests, and OpenNext Cloudflare bundling passed.
- Original chat handler, chat/Gemini/pricing tests, environment template, and Prettier configuration remain unchanged.
- Generated search index matches the pre-migration bytes exactly.
- Chromium: all 14 page routes return 200; demo auth redirects work; unknown routes return 404. The translation patch is active at DOMContentLoaded.
- Final production Chromium checks: home (1672x941), GPU (1280x1024), and edge (1600x1024) hero images decode correctly; normal page navigation has zero hydration/page errors. Normal Lenis section offsets are approximately 176px with the unchanged offset/CSS combination.
- Reduced-motion section anchors land at 88px on home and GPU pages. Wrapping existing text in font elements after hydration and changing billing/GPU tabs causes no hydration or page errors. The only console error is the deliberately requested 404.

## Rendered head differences

Original SSR was rendered from the existing dist/server bundle using an isolated legacy runtime. Next output is read from its final prerendered pages. Attribute order is normalized. Framework asset scripts, stylesheet bundle URLs, preload hints, and head ordering differ. The following compares all title, meta, canonical, favicon, Google Font stylesheet, and preconnect tags. Next automatically adds social title/description defaults. No original SEO tags are removed.

### /ai-gpu-server

```diff
+ <meta content="Cloud GPU servers — NetForChoice Cloud" name="twitter:title">
+ <meta content="Fast, secure and scalable GPU infrastructure for AI training, inference, SaaS and high-performance computing." name="twitter:description">
```

### /dashboard

```diff
+ <meta content="Overview | NetForChoice customer portal" property="og:title">
+ <meta content="AI-ready data center infrastructure for mission-critical workloads." property="og:description">
+ <meta content="Overview | NetForChoice customer portal" name="twitter:title">
+ <meta content="AI-ready data center infrastructure for mission-critical workloads." name="twitter:description">
```

### /edge-datacenters

```diff
+ <meta content="Tier III data centers in India — NetForChoice Data Centers" name="twitter:title">
+ <meta content="Colocation and managed services in Tier III facilities in Noida, Mumbai and Bengaluru with a 99.99% uptime SLA." name="twitter:description">
```

### /

```diff
+ <meta content="NetForChoice Data Centers — AI-ready data center infrastructure" name="twitter:title">
+ <meta content="Secure, scalable colocation and GPU infrastructure for mission-critical workloads across India, the Middle East and the US." name="twitter:description">
```

### /login

```diff
+ <meta content="Customer login | NetForChoice" property="og:title">
+ <meta content="AI-ready data center infrastructure for mission-critical workloads." property="og:description">
+ <meta content="Customer login | NetForChoice" name="twitter:title">
+ <meta content="AI-ready data center infrastructure for mission-critical workloads." name="twitter:description">
```

### /services/data-migration

```diff
+ <meta content="Data Migration Services | NetForChoice" property="og:title">
+ <meta content="Move files, databases and servers with a tested plan. Check the destination before switching users over." property="og:description">
+ <meta content="Data Migration Services | NetForChoice" name="twitter:title">
+ <meta content="Move files, databases and servers with a tested plan. Check the destination before switching users over." name="twitter:description">
```

### /services/managed-services

```diff
+ <meta content="Managed IT Services for Growing Businesses | NetForChoice" property="og:title">
+ <meta content="Servers, backups, patches and monitoring handled by one team. Keep control of approvals while we handle routine maintenance." property="og:description">
+ <meta content="Managed IT Services for Growing Businesses | NetForChoice" name="twitter:title">
+ <meta content="Servers, backups, patches and monitoring handled by one team. Keep control of approvals while we handle routine maintenance." name="twitter:description">
```

### /services/network-operations

```diff
+ <meta content="Network Operations Center Services | NetForChoice" property="og:title">
+ <meta content="Keep every link, router and switch under watch. Track faults across sites and coordinate the response with your providers." property="og:description">
+ <meta content="Network Operations Center Services | NetForChoice" name="twitter:title">
+ <meta content="Keep every link, router and switch under watch. Track faults across sites and coordinate the response with your providers." name="twitter:description">
```

### /services/remote-hands

```diff
+ <meta content="Remote Hands Support | NetForChoice" property="og:title">
+ <meta content="On-site engineers for your racks when your team cannot travel. Send instructions and receive confirmation when the work is complete." property="og:description">
+ <meta content="Remote Hands Support | NetForChoice" name="twitter:title">
+ <meta content="On-site engineers for your racks when your team cannot travel. Send instructions and receive confirmation when the work is complete." name="twitter:description">
```

### /services/security-audits

```diff
+ <meta content="Security Audit Services | NetForChoice" property="og:title">
+ <meta content="Find the gaps in your systems and get a clear list of fixes. Review each finding with the people responsible for resolving it." property="og:description">
+ <meta content="Security Audit Services | NetForChoice" name="twitter:title">
+ <meta content="Find the gaps in your systems and get a clear list of fixes. Review each finding with the people responsible for resolving it." name="twitter:description">
```

### /services/server-monitoring

```diff
+ <meta content="Server Monitoring Services | NetForChoice" property="og:title">
+ <meta content="Spot server problems before your users do. Follow changes in server health and route alerts to the right person." property="og:description">
+ <meta content="Server Monitoring Services | NetForChoice" name="twitter:title">
+ <meta content="Spot server problems before your users do. Follow changes in server health and route alerts to the right person." name="twitter:description">
```

### /services/soc-as-a-service

```diff
+ <meta content="SOC as a Service | NetForChoice" property="og:title">
+ <meta content="A security operations team watching your systems, without building one in house. See how alerts are checked, escalated and documented." property="og:description">
+ <meta content="SOC as a Service | NetForChoice" name="twitter:title">
+ <meta content="A security operations team watching your systems, without building one in house. See how alerts are checked, escalated and documented." name="twitter:description">
```

### /solutions/cloud-migration

```diff
+ <meta content="Cloud Migration Services for Indian Businesses | NetForChoice" property="og:title">
+ <meta content="Move apps and data with a tested pilot. Check dependencies and plan the switch before moving production workloads." property="og:description">
+ <meta content="Cloud Migration Services for Indian Businesses | NetForChoice" name="twitter:title">
+ <meta content="Move apps and data with a tested pilot. Check dependencies and plan the switch before moving production workloads." name="twitter:description">
```

### /solutions/cyber-security

```diff
+ <meta content="Cyber Security Services in India by NetForChoice" name="twitter:title">
+ <meta content="Cyber security services by NetForChoice for apps, networks, cloud and servers. Threat detection, VAPT, SOC and NOC support and staff awareness training." name="twitter:description">
```

## Limits and remaining acceptance checks

- Exact head equality is not claimed: Next derives the additional social tags above and emits its own runtime resources. Cyber-security JSON-LD is preserved in the page body, following App Router rendering, rather than in the original head.
- The patch uses next/script beforeInteractive. Its code executes before hydration, but Next emits async runtime script tags earlier in the serialized head. The literal first-script-tag acceptance condition is not met.
- A separate aggressive experiment wrapping text nodes before hydration produced React hydration mismatch warnings. The post-hydration translated-node interaction check passes. Live Google Translate and the zero-warning pre-hydration translation acceptance condition remain unverified/unmet; this migration is not marked fully accepted.
- No Cloudflare deployment or secrets were changed. Live Gemini and production Upstash were not contacted; existing deterministic tests cover the handler, rate limiting, and mocked Gemini behavior.
- Vite remains a development dependency for Vitest; app development/building uses Next and chat indexing uses esbuild. The old Bun lockfile is retained; OpenNext explicitly runs npm run build.
- An existing unformatted pricing test is excluded only from the Prettier lint rule so its bytes remain unchanged; other lint rules and all TypeScript strictness remain active.
