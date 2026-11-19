# naxified-web

The Naxified agency website: Next.js 16, TypeScript and Tailwind v4, built from the Naxified design canvas. Sanity will manage the content next.

## Status

| Page                                                                   | State                                                                                            |
| ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| Home (`/`)                                                             | Built: matches the desktop artboard, with our own tablet and phone layouts                       |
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

The `Dockerfile` builds the standalone server. In Coolify: new resource, this GitHub repository, build pack **Dockerfile**, port **3000**, environment `SITE_URL=https://naxified.com` and `SANITY_REVALIDATE_SECRET`. The container health check calls `/api/health`. Put Cloudflare in front for the CDN.

## Automatic redeploy (staging)

Every push to `feat/home-page` builds the image on GitHub (`image` workflow) and then, in its `deploy` job,
logs in to the VPS with a deploy-only SSH key and restarts the `naxified-web` container on the new image.
The key's `authorized_keys` line forces one command, so it can do nothing else on the server. One-time setup:

1. On the VPS, make the key and allow it to run only the redeploy:

   ```bash
   ssh-keygen -t ed25519 -N "" -C github-deploy-naxified-web -f /root/naxified-deploy
   echo "restrict,command=\"cd /opt/naxified-web && docker compose pull -q && docker compose up -d\" $(cat /root/naxified-deploy.pub)" >> /root/.ssh/authorized_keys
   echo "187.127.124.251 $(cut -d' ' -f1,2 /etc/ssh/ssh_host_ed25519_key.pub)"
   ```

2. In GitHub, Settings → Secrets and variables → Actions, add `VPS_HOST` (`187.127.124.251`), `VPS_USER`
   (`root`), `VPS_KNOWN_HOSTS` (the line the last command printed), `VPS_SSH_KEY` (the whole content of
   `/root/naxified-deploy`) and, if SSH is not on port 22, `VPS_PORT`. Then delete the private key on the
   VPS: `rm /root/naxified-deploy`.

Until those secrets exist the job skips itself. After a redeploy it waits for `/api/health` to answer.

## Content (Sanity)

The Home page's video reviews and FAQ come from Sanity: project `bvprc5dk`, dataset `production`. The Studio is its own app in the `studio-nexified` repo (hosted at naxified.sanity.studio). Until the Home Page document lists something, the site shows the built-in content from `src/content/`.

For instant updates after a publish, add a webhook in [Sanity Manage](https://www.sanity.io/manage/project/bvprc5dk/api/webhooks):

| Setting    | Value                                                      |
| ---------- | ---------------------------------------------------------- |
| URL        | `https://naxified.com/api/revalidate`                      |
| Dataset    | `production`                                               |
| Trigger on | Create, Update, Delete                                     |
| Projection | `{_type}`                                                  |
| Secret     | the same value as `SANITY_REVALIDATE_SECRET` on the server |

Without it, content still refreshes within an hour.

## Where things live

| Path                               | What                                                                                       |
| ---------------------------------- | ------------------------------------------------------------------------------------------ |
| `src/app/`                         | Routes and metadata files (sitemap, robots, manifest, icons, share image)                  |
| `src/components/modules/Home/`     | One folder per Home section                                                                |
| `src/components/shared/`           | Header, footer, icon sprite, JSON-LD                                                       |
| `src/content/`                     | Copy and data (FAQ, reviews, services, contact details). Sanity replaces these files later |
| `src/styles/home/`                 | The Home design stylesheet, ported from the canvas                                         |
| `src/styles/home/10-additions.css` | Changes the client asked for on top of the canvas                                          |
| `src/lib/scrollProgress.ts`        | Pinned-section scroll maths (About highlight, Selected Work stage), unit-tested            |
| `src/assets/`                      | Images, imported by components and optimised by `next/image`                               |

Project rules for people and agents are in [`AGENTS.md`](AGENTS.md).
