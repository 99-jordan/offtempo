# OffTempo

Marketing site for **OffTempo** — a Business Growth Studio helping founder-led businesses close the gap between what they are and what the market perceives online.

- **Stack:** TanStack Start, React 19, Tailwind CSS 4, Vite, Nitro (Cloudflare)
- **Dev:** `npm install` then `npm run dev` (default port **8080**)
- **Build:** `npm run build` · **Lint:** `npm run lint`

Brand and copy live in `src/lib/site-config.ts`. Routes are file-based under `src/routes/`.

## Key routes

| Path | Purpose |
|------|---------|
| `/` | Home |
| `/approach` | Editorial approach experience |
| `/angles` | Capabilities |
| `/perspectives` | Insights library (research essays) |
| `/sample-audit` | Illustrative Presence / Momentum Index sample |
| `/proposal` | Printable proposal shell |

## Deploy

Production builds target **Cloudflare Workers** via Nitro. Worker name is configured in `vite.config.ts` (`offtempo`).

## Licence

Private. © OffTempo.