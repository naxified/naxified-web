# naxified-web

The Naxified agency website: Next.js 16, TypeScript and Tailwind v4, built from the Naxified design canvas, with the Home FAQ and video reviews in Sanity.

## Status

| Page                                                                   | State                                                                      |
| ---------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| Home (`/`)                                                             | Built: matches the desktop artboard, with our own tablet and phone layouts |
| Services, Projects, Case Study, Reviews, About, Contact, service pages | Built, live on naxified.com (the full list is in `AGENTS.md`)              |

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

CI runs the first line plus the build on every push to `main` and every pull request. The `image` workflow runs the
first line again before it builds, so nothing reaches staging or production until it passes.

## Deploy (our VPS, no Coolify, no CDN)

The `Dockerfile` builds the standalone server. GitHub Actions builds the image and pushes it to GitHub's registry;
the VPS (`187.127.124.251`) only pulls it and restarts the container (below). The server's settings live in
`/opt/naxified-web/.env` (staging) and `/opt/naxified-web/production/.env` (naxified.com): `SITE_URL`,
`SANITY_REVALIDATE_SECRET` and, for the forms, `RESEND_API_KEY`, `CONTACT_TO` and `CONTACT_FROM` (defaults in
`.env.example`). The container's health check calls `/api/health`, which answers 503 and names the setting when one
is missing or invalid, so a bad `.env` fails the deploy. There is no CDN in front: images come from the server's own
optimizer, warmed after each deploy by `scripts/warm-images.sh`. Coolify is not used and must not be installed.

## Automatic redeploy (staging)

Every push to `feat/home-page` builds the image on GitHub (`image` workflow); its `deploy` job then logs in to
the VPS with a deploy-only SSH key and waits for `/api/health`. On the VPS that key's `authorized_keys` line
forces one command, `/opt/naxified-web/bin/redeploy.sh` (pull, restart `naxified-web`, check the gateway), so
it can do nothing else on the server.

The site goes through the gateway nginx of another project (`hatim_backend-nginx-1`). Every hatim deploy
restores that project's own compose file and recreates the gateway, which drops anything added to it. So
naxified never edits hatim's files: `deploy/vps/naxified-gateway.sh`, run every minute by a systemd timer and
after each redeploy, copies naxified's server block into the running gateway when it is missing and reloads
it, only if `nginx -t` passes (otherwise it takes the block out again). After a hatim deploy the site is back
within a minute, and the other sites are never touched.

One-time setup, as root on the VPS: paste `deploy/vps/install.sh` whole. It installs the guard and the
redeploy command, starts the timer, brings the site back, and makes a new deploy key without printing it.
Then, yourself (not through any assistant): copy `cat /root/naxified-deploy` into the `VPS_SSH_KEY` secret,
and only after that `rm /root/naxified-deploy`. The other secrets: `VPS_HOST` (`187.127.124.251`),
`VPS_USER` (`root`), `VPS_KNOWN_HOSTS` (the output of
`echo "187.127.124.251 $(cut -d' ' -f1,2 /etc/ssh/ssh_host_ed25519_key.pub)"`). Edit the scripts next to
`install.sh`, then regenerate it, so they stay the same.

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

## Production (naxified.com)

`main` deploys production the same way: the `deploy-production` job asks the VPS for `redeploy production`,
which restarts `naxified-web-prod` from `/opt/naxified-web/production` (its own compose project `naxified-prod`,
the `main` image, the same memory and CPU limits as staging) and waits until it is healthy. Its gateway blocks
are `deploy/vps/nginx/naxified-prod-http.conf` (port 80: certificate checks and the redirect to HTTPS) and
`naxified-prod-https.conf` (loaded by the guard only once the `naxified.com` certificate exists; `www` redirects
to the bare domain, no `noindex`). `deploy/vps/naxified-certs.sh`, run hourly and after each production deploy,
requests the `naxified.com` certificate once `naxified.com` and `www.naxified.com` both point at the VPS, and
renews naxified's own certificates only (each certbot call names its certificate). To roll back, set `IMAGE`
in `/opt/naxified-web/production/.env` to a `sha-xxxxxxx` tag and run `docker compose up -d` there.

A redeploy rolls itself back: `redeploy.sh` notes the image the container runs before it pulls, and if the new one
is not healthy within two minutes it starts the previous image again and exits 1, so the workflow shows red while
the site stays on the last good version. To update only that script on the VPS, copy `deploy/vps/redeploy.sh` to
`/opt/naxified-web/bin/redeploy.sh` (as root, mode 755); do not re-run `install.sh` for it, which makes a new deploy
key.

One-time setup, as root on the VPS: `deploy/vps/install-production.sh` (generated from the files next to it).
It keeps the deploy key and staging as they are and changes nothing outside `/opt/naxified-web` and its two
systemd timers.
