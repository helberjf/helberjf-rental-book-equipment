# Rental admin (React + Vite)

Administration interface for the rental system: equipment and physical units, staff, event bookings, calendar, payments and monthly reports, in Portuguese and English. It also serves the public landing page.

## Run

```bash
cp .env.example .env   # set VITE_API_SERVER to the API URL
npm install
npm run dev
```

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm test` | Domain tests in `src/domain` (Node test runner) |

See the [repository README](../README.md) for the API and the full workflow.
