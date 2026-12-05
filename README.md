# Right First Time Plumbing

The site for [rightfirsttimeplumbing.com](https://www.rightfirsttimeplumbing.com):
one Next.js page, built as plain static files (`output: "export"`).

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # writes the site to out/
npm run preview  # serves out/ locally, as it will be served live
```

## Deploying

A push to `main` builds the site and copies `out/` to the Hetzner server
(repo `infra`), where Caddy serves it (`.github/workflows/deploy.yml`).
New files are live as soon as the copy finishes.

## Images

There's no image server, so `next/image` serves files from `public/` exactly as
they are. Save new photos as WebP at the size they're shown (about 1200–2400 px
wide), e.g. `cwebp -q 78 -resize 1600 0 photo.jpg -o photo.webp`.
`owen-van.jpg` stays a JPEG because it's the social-media preview image.
