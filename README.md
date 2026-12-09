# VC Intel

Live Demo: https://vc-intel-g75x.vercel.app

VC Intel is a venture capital intelligence dashboard designed to help users explore early-stage companies, review company-level information, monitor business signals, and organize potential investment opportunities.

The application brings company discovery, signal scoring, saved searches, curated lists, notes, and company enrichment into one interface.

## Features

- Portfolio-style overview: View tracked-company metrics, top companies by signal score, and recent company signals from the dashboard.
- Company discovery: Browse and search the company directory by company name, description, sector, location, and tags.
- Filtering and sorting: Narrow the directory by funding stage and sector, then sort by company name, signal score, team size, team growth, funding raised, or founding year.
- Company profiles: Review company descriptions, website, headquarters, founding year, funding stage, team size, growth, investors, founders, tags, and available activity signals.
- Company signals: Explore signals such as hiring activity, blog posts, changelog updates, press coverage, funding, partnerships, and product launches. Signals are marked by strength (hot, warm, or cool).
- Signal scoring: Use the displayed 0–100 signal score to compare companies in the sample dataset.
- Saved companies and curated lists: Save companies and group them into custom lists for later review.
- Saved searches: Save search queries and filters, then revisit or run those searches again.
- Notes: Add and manage company-specific research notes.
- Company enrichment demo: View a structured enrichment summary, keywords, and detected-signal examples for a company.
- CSV export: Export company search results or the companies in a selected list.
- Alerts and settings: View local notifications, mark alerts as read, and manage basic profile preferences.

## Tech Stack

| Area | Technologies |
| --- | --- |
| Frontend | React 18, TypeScript |
| Build tool | Vite |
| UI components | shadcn/ui, Radix UI |
| Styling | Tailwind CSS |
| Routing | React Router |
| Data visualization | Recharts |
| Forms and validation | React Hook Form, Zod |
| Icons | Lucide React |
| Client-side data | Browser localStorage |
| Testing | Vitest, Testing Library |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS version recommended)
- npm (included with Node.js)
- Git

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/jadhavaditi146/VC-Intel.git
   ```

2. Open the project directory:

   ```bash
   cd VC-Intel
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in the terminal. Vite commonly serves the app at `http://localhost:5173`.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run build` | Create an optimized production build. |
| `npm run build:dev` | Create a development-mode build. |
| `npm run preview` | Preview the production build locally. |
| `npm run lint` | Run ESLint. |
| `npm test` | Run the test suite once with Vitest. |
| `npm run test:watch` | Run Vitest in watch mode. |

## Project Structure

```text
VC-Intel/
├── public/                 # Static public assets
├── src/
│   ├── components/         # Shared layout, navigation, search and UI components
│   ├── data/               # Company and signal sample data
│   ├── hooks/              # Reusable React hooks
│   ├── lib/                # Browser storage, enrichment and utility logic
│   ├── pages/              # Overview, companies, profiles, lists, saved searches, alerts and settings
│   ├── test/               # Test setup and test files
│   ├── types/              # TypeScript types
│   ├── App.tsx              # Application routes and providers
│   └── main.tsx             # Application entry point
├── index.html
├── package.json
├── tailwind.config.ts
├── tsconfig*.json
├── vite.config.ts
└── vitest.config.ts
```

## Data and Implementation Notes

VC Intel is currently a frontend prototype. The repository uses a predefined sample company dataset in `src/data/companies.ts`; company records and signals are not currently loaded from a live venture-capital data provider.

User-created notes, lists, saved searches, saved companies, and enrichment results are stored in the browser's `localStorage`. This means the data is specific to the browser and device where the app is used; it is not synchronized across users or devices.

The company enrichment flow in `src/lib/enrich.ts` currently returns simulated example data after a short delay. It is structured as a placeholder for a future backend/API integration and does not currently perform live website scraping or AI-powered research. Likewise, the alerts screen displays locally stored notifications rather than a live monitoring or notification service.

These implementation boundaries are worth keeping in mind when evaluating the current prototype or planning production deployment.

## Production Build

Create the production bundle with:

```bash
npm run build
```

Vite writes the generated files to the `dist/` directory. To preview the production build locally:

```bash
npm run preview
```

The `dist/` directory can be deployed to a static hosting platform that supports Vite applications.

## Future Enhancements

Potential next steps include integrating a persistent backend and database, connecting reliable company and funding data sources, implementing real-time signal monitoring, and replacing the simulated enrichment flow with a secure server-side enrichment service.

## License

No license has been specified for this repository yet.
