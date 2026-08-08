# Amrutham

Premium website redesign for **Amrutham — The Nectar of Indian Cuisine**  
(Moosburg an der Isar).

## Status

- **Phase 1 complete:** architecture, sitemap, design system, content inventory
- **Phase 2 complete:** Next.js + TypeScript + Tailwind scaffold, locale routes, design tokens, layout shells

See:
- [`docs/phase-1/README.md`](docs/phase-1/README.md)
- [`docs/phase-2/README.md`](docs/phase-2/README.md)

Full product/engineering case-study README will be finalized in Phase 10.

## Local development

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (redirects to `/de`).

### Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Production server |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check |

### Environment variables

Copy `.env.example` to `.env.local` when needed. No secrets required for Phase 2.
