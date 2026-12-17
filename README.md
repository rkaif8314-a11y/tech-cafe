# Tech Cafe

A focused campus-cafe web application for browsing a menu, placing food orders, and coordinating cafe operations.

Tech Cafe is a portfolio project and working product prototype—not a general-purpose food-delivery marketplace or a full Zomato clone. The codebase keeps the student ordering experience and the supporting cafe workflows in one maintainable application.

## What it includes

- **Student experience:** browse and search the cafe menu, view item details, customize items, manage a cart, check out, and view order status/history.
- **Cafe administration:** review incoming orders, manage menu items and stock, and view operational summaries.
- **Delivery workflow:** review delivery tasks, manage an active delivery, and view delivery earnings/profile screens.
- **CafeAI (optional):** menu-grounded food suggestions through the `/api/cafe-ai` serverless endpoint. It is available only when the deployment provides the API route and an OpenAI API key.
- **Demo fallback:** bundled sample menu/order data keeps the front end explorable when the optional Supabase data service is not configured or is unavailable.

The screens are a prototype. A production rollout would still require a verified database schema, tested authorization policies for every data operation, and end-to-end testing with real campus users.

## Technology

- React 19, TypeScript, and Vite
- Tailwind CSS
- Firebase Authentication and Firestore profile documents
- Supabase REST data access for menu, orders, and delivery records
- Vercel serverless function for the optional CafeAI endpoint
- Firebase Hosting configuration for static frontend hosting

The current project intentionally retains its existing Firebase-authentication and Supabase-data arrangement. The two services are not interchangeable: Firebase handles the sign-in/profile flow in the active auth gate, while the application data adapter currently targets Supabase. Do not remove or replace either integration without first planning and testing the migration.

## Run locally

**Requirements:** Node.js 20 or newer and npm.

```bash
git clone https://github.com/rkaif8314-a11y/tech-cafe.git
cd tech-cafe
npm install
cp .env.example .env.local
npm run dev
```

Vite starts the app at [http://localhost:3000](http://localhost:3000).

The UI can use bundled demo data without cloud configuration. To test cloud-backed menu/order data, configure the Supabase variables described below and ensure the corresponding tables and access policies exist in your Supabase project.

## Environment variables

Copy `.env.example` to `.env.local` and fill in only the integrations you intend to use.

| Variable | Purpose |
| --- | --- |
| `VITE_SUPABASE_URL` | Supabase project URL used by the data adapter |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Supabase publishable/anon key used by the browser |
| `OPENAI_API_KEY` | Optional server-side key for CafeAI; never expose it with a `VITE_` prefix |
| `OPENAI_MODEL` | Optional model override for CafeAI |

Firebase's browser configuration is currently defined in `src/firebase.ts`. Firebase web config values are client identifiers, not admin credentials; protect the project with Authentication settings, authorized domains, and Firestore Security Rules. Never put a Firebase service-account key or Supabase service-role key in browser code or commit either secret.

The repository does not currently provision the Supabase schema. The configured Supabase project must contain the tables/columns expected by `src/lib/supabaseRest.ts` and appropriate Row Level Security policies.

## Useful commands

```bash
npm run dev      # Start the local development server
npm run lint     # Run the TypeScript check
npm run build    # Create the production build in dist/
npm run preview  # Preview the production build locally
```

## Deployment notes

- **Vercel (primary):** the repository includes `vercel.json`; this is the intended deployment target for the frontend and the `api/cafe-ai.ts` function. Add the required environment variables in the Vercel project settings.
- **Optional Firebase Hosting:** `firebase.json` contains a static SPA hosting configuration if you choose to deploy the frontend there manually. Firebase Hosting is separate from Firebase Authentication and does not host the Vercel-style `/api/cafe-ai` function. The active automated deployment target is Vercel.
- Configure Firebase Authentication authorized domains and deploy `firestore.rules` to the correct Firebase project before testing sign-in.

## Repository structure

```text
api/                    Optional CafeAI serverless endpoint
docs/                   Maintenance, testing, and release notes
public/                 Static assets and app manifest
src/components/         Student, admin, delivery, and shared UI
src/data/mockData.ts    Local demo data
src/lib/                Supabase data-access adapter
src/firebase.ts         Firebase client initialization
src/App.tsx             Main application and workflow state
src/main.tsx            React entry point and active Firebase AuthGate
```

## Verification before changes are merged

```bash
npm install
npm run lint
npm run build
```

For the manual scenarios, see [docs/testing.md](docs/testing.md). See [docs/maintenance.md](docs/maintenance.md) before changing integrations or removing a feature.

## Project status

Tech Cafe is maintained as a focused portfolio prototype. The priority is a clear, demonstrable campus-cafe workflow and a codebase that is understandable and maintainable—not adding marketplace-scale features.
