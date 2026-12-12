# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Technical peers, founders, and potential collaborators** *(inferred from site copy)* evaluating Jianyue Hugo Liang's background, active organisations, and infrastructure writing before reaching out.
- **Readers arriving from search, RSS, or friend links** reading technical guides on Linux, servers, and networking.
- **Web neighbours and indie site owners** visiting `/links/` to discover friend sites or copy metadata for a link exchange.

## Product Purpose

`jhl.idv.hk` is the personal profile, project index, blog, and link directory of Jianyue Hugo Liang (Founder & CEO of JianyueLab, developer, translator, and IBDP student based in Tokyo). It serves as a durable personal home on the web that introduces who he is, showcases his long-running organisations, publishes technical writing, and makes it easy to get in touch.

## Positioning

Unlike generic developer portfolio templates, the site grounds its interactions and information architecture directly in Jianyue's real work and interests: telecommunications/networking (BGP, RIPE NCC, servers, `traceroute`, Navigation Timing) and aviation (great-circle route `ZSHC → ZSPD → RJTT`, flight numbers, split-flap boards, flight-plan waypoints).

## Operating Context

- **Stack**: Static Astro 7 site built with Bun, Markdown/MDX (`@astrojs/markdown-satteri`), Shiki dual-theme syntax highlighting, and lightweight `animejs` motion.
- **Verification**: Every change is gated by `bun run verify` (`bun test`, `astro build`, `scripts/verify-blog-output.ts`, and `scripts/verify-dist.ts`).
- **Deployment & analytics**: Served statically at `https://jhl.idv.hk`, with Umami-compatible analytics (`analyze.jianyuelab.co`) and Orbit (YunZheng Lab) hosting attribution in the footer.

## Capabilities and Constraints

- **Multilingual architecture (`en`, `ja`, `zh`)**: Full UI dictionary (`src/i18n/ui.ts`), profile data (`src/data/profile.ts`), project data (`src/data/projects.ts`), and hreflang/RSS/sitemap generation exist for all three locales; `en` and `zh` are active, while `ja` is currently disabled via `disabledLocales` in `src/lib/i18n.ts`.
- **Canonical routing**: Default locale (`en`) serves at root (`/`, `/about/`, `/blog/`, `/projects/`, `/links/`, `/rss.xml`), with noindex redirects from legacy `/en/*` paths.
- **Progressive enhancement**: Content stays readable without JavaScript; copy buttons, connection telemetry, live search/topic filtering (enabled once a locale reaches `BLOG_FILTER_MIN_POSTS`), and scroll reveals layer cleanly on top.
- **Open decisions**: Whether and when to re-enable `ja` in `src/lib/i18n.ts`, and whether additional blog series (such as `BGP101.md`) will be published soon.

## Brand Commitments

- **Name**: `Jianyue Hugo Liang` (`Jianyue Hugo Liang, a.k.a. Janyue Aosugi` on the About biography).
- **Origin & contact**: `https://jhl.idv.hk`, `ja@jhl.hk`, GitHub (`jhl-hk`), LinkedIn (`jhl-hk`), RSS (`/rss.xml`).
- **Voice**: Quiet, factual, concise, and technical without marketing hype or invented metrics.
- **Content truthfulness**: All organisations, roles, dates, skills, certifications, and friend links live in typed data files (`src/data/`); never fabricate testimonials, benchmarks, or stats.

## Evidence on Hand

- Profile biography, timeline, skills, languages, and certifications: `src/data/profile.ts`
- Portrait photograph: `src/assets/profile/portrait.jpg`
- Featured organisations: `src/data/projects.ts`
- Generated Natural Earth 50m great-circle hero map data: `src/data/hero-map.ts`
- Published technical articles: `src/content/blog/`
- Friend sites and local icons: `src/data/links.ts` and `src/assets/links/`
- Local footer attribution logo: `src/assets/footer/orbit-logo.webp`

## Product Principles

1. **Let real work lead.** Highlight active organisations, real writing, and live telemetry rather than marketing claims or filler metrics.
2. **Ground metaphors in real domains.** Aviation and network-engineering motifs belong only where they clarify structure (navigation hops, reading progress, project status, real load timing).
3. **Stay fast and resilient.** Prefer static HTML, local assets, and progressive enhancement so pages remain legible offline, without JS, and on slow mobile connections.
4. **Preserve multilingual readiness.** Keep all UI strings and structured profile/project copy in `src/i18n/ui.ts` and `src/data/` so locales can be toggled cleanly without template rewrites.

## Accessibility & Inclusion

- Target WCAG AA contrast (`≥4.5:1` body/UI text, `≥3:1` large text and non-text controls) across both light and dark themes, including syntax-highlighted code blocks.
- Maintain `≥44px` touch targets on mobile/coarse pointers, visible keyboard focus rings, logical landmarks and heading order, and intentional `prefers-reduced-motion` behaviour without destructive global overrides.
