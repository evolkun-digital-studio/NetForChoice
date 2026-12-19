# NetForChoice design reference

Inspected src/styles.css, routes/index.tsx, ai-gpu-server.tsx, edge-datacenters.tsx, home/HomeSections.tsx, edge/EdgeSections.tsx, Header.tsx, nav-data.ts, Footer.tsx, shared.tsx, FadeUp.tsx and ui/button.tsx.

- The shared sans and serif stack is "Google Sans Flex Variable", "Google Sans Flex", "Inter Tight", "Noto Sans Devanagari", "Noto Sans SC", "Noto Sans Arabic", "Noto Sans JP", system-ui, -apple-system, sans-serif. The mono stack is "JetBrains Mono", ui-monospace, monospace.
- Body 16px/1.5 at 400. XS 12px, small 14px, subtitle 18px. Headings 28px/1.1 at 300, tracking -0.03em. H3–H6 22px/1.2. Strong and bold 500. Eyebrow 12px, uppercase, 500, 0.08em. Homepage title clamp(28px, 2.8vw, 38px)/1.15 at 280, tracking -0.03em. Edge hero declares clamp(2.25rem,4.6vw,4.25rem) but the unlayered semantic rule wins. The enterprise title follows the homepage.
- Ink #0A0A0C, secondary ink #16161A, paper #FFFFFF, mist #F6F6F3, line #E8E8E4, muted #6A6A72, iris #044DE3, deep #0B1E5B, soft #EAF1FF, mint #10A37F, destructive #D93636. The header uses #111111, #334155, #64748B, #0048E0, #044DE3, #F6F6F3 and #E8E8E8. Homepage hero copy #FAF8F4.
- Container 1240px, gutters 16/24/32px at base/640/1024. Header 64px high, maximum 1600px, desktop from 1280px. Section padding 80/112px, compact bands 64px. Split hero gap 48px and vertical padding 48/64px. Tailwind breakpoints 640, 768, 1024, 1280, 1536px.
- Radii 8, 10, 12, 16, 20 and 24px (sm to 3xl), full for circles. Borders 1px line, interactive cards hover to ink. Focus outline 2px iris, offset 3px, radius 8px.
- Soft shadow `0 1px 2px rgb(10 10 12 / 0.04), 0 6px 20px -10px rgb(10 10 12 / 0.12)`. Lift `0 2px 6px rgb(10 10 12 / 0.05), 0 24px 48px -20px rgb(10 10 12 / 0.22)`.
- Shared XL buttons use 48px minimum height, 24px horizontal padding, 8px gap, 12px radius, 0.95rem text at 500 and 16px Lucide icons. Ink hover iris, line ink/15 hover ink and mist, white hover iris-soft, lineLight white/25 hover white and white/10. Color transition 200ms.
- Lucide React, 18px icons on 40px tiles. FadeUp uses y 24px, opacity 0 to 1, 600ms cubic-bezier(0.22,1,0.36,1), viewport margin -60px. Home hero 12px, 700ms easeOut, delays 0/100/200ms. Header menu 180ms, y -6px. Drawer 220ms, y -12px. Reduced motion follows the device preference.
