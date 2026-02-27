# CodeHere Metrics Dashboard

Live transparency dashboard for CodeHere showing real-time metrics.

## Deployment

Deployed at: https://metrics.codehere.uk

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Features

- Real-time GitHub stats (stars, forks, watchers)
- Real-time NPM stats (downloads, latest version)
- Success rates (coming soon)
- Provider distribution (coming soon)
- Auto-refresh every 5 minutes

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS
- Recharts for visualizations

## Data Sources

- GitHub API (public, no auth needed)
- NPM Registry API (public, no auth needed)
- Future: Internal metrics from .codehere/metrics.sqlite

## Deployment

### Vercel

1. Create new project in Vercel
2. Import this repository
3. Deploy
4. Configure custom domain: metrics.codehere.uk

### Environment Variables

None required for MVP (using public APIs only)

## Phase Status

- [x] Phase 1: Data collection infrastructure (completed Feb 27)
- [x] Phase 2: API endpoint (completed Feb 27)
- [x] Phase 3: Dashboard UI (completed Feb 27)
- [ ] Phase 4: Deploy to metrics.codehere.uk (pending)
- [ ] Phase 5: Polish (pending)

## Next Steps

1. Deploy to Vercel
2. Configure DNS for metrics.codehere.uk
3. Add link from landing page footer
4. Announce in Discord (when launched)
