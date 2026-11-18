# naxified-web

The Naxified agency website: Next.js 16, TypeScript and Tailwind v4, built from the Naxified design canvas. Sanity will manage the content next.

## Status

| Page                                                                   | State                                                                                            |
| ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| Home (`/`)                                                             | Built, matches the desktop artboard                                                              |
| Services, Projects, Case Study, Reviews, About, Contact, service pages | Designed on the canvas, not built yet (links point at their future paths in `src/lib/routes.ts`) |

## Run it

```bash
pnpm install
pnpm dev                    # http://localhost:3000
```

Production build, the way the server runs it:

```bash
pnpm build
SITE_URL=https://naxified.com pnpm start
```

## Checks

```bash
pnpm lint && pnpm format:check && pnpm typecheck && pnpm test
pnpm build && PORT=3200 pnpm start   # then, in another terminal:
pnpm test:e2e
```

CI runs the first line plus the build on every push to `main` and every pull request.

## Deploy (VPS with Coolify)

The `Dockerfile` builds the standalone server. In Coolify: new resource, this GitHub repository, build pack **Dockerfile**, port **3000**, environment `SITE_URL=https://naxified.com`. The container health check calls `/api/health`. Put Cloudflare in front for the CDN.

## Where things live

| Path                           | What                                                                                       |
| ------------------------------ | ------------------------------------------------------------------------------------------ |
| `src/app/`                     | Routes and metadata files (sitemap, robots, manifest, icons, share image)                  |
| `src/components/modules/Home/` | One folder per Home section                                                                |
| `src/components/shared/`       | Header, footer, icon sprite, JSON-LD                                                       |
| `src/content/`                 | Copy and data (FAQ, reviews, services, contact details). Sanity replaces these files later |
| `src/styles/home/`             | The Home design stylesheet, ported from the canvas                                         |
| `src/assets/`                  | Images, imported by components and optimised by `next/image`                               |

Project rules for people and agents are in [`AGENTS.md`](AGENTS.md).
