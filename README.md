# Tech Cafe

A campus-focused food discovery and ordering prototype built around the needs of a university community.

> **Project status:** Portfolio prototype — not an official IIT Bhilai service and not open for real orders. Menu items, prices, ratings, student accounts and order activity are demonstration data.

## What it demonstrates

- Browse a campus-style menu, search items and view item details.
- Customize items, manage a cart and walk through a checkout flow.
- Explore order history and a simulated order-tracking experience.
- Demonstrate separate student, kitchen-admin and delivery-partner interfaces.
- Use Supabase Auth and database access for the connected demo environment.
- Optionally try CafeAI menu recommendations through the server-side API route.

This is a learning and engineering prototype, not a production food-delivery service.

## Technology

- React, TypeScript and Vite
- Tailwind CSS
- Supabase Auth and PostgREST
- Vercel serverless API route for optional CafeAI
- GitHub Actions for type-check and build verification

## Run locally

Requirements: Node.js 20+ and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Add your own Supabase project URL and publishable key to `.env.local`. The optional CafeAI endpoint also needs an OpenAI API key configured as a server-side environment variable in the deployment environment. Never commit real credentials.

## Useful commands

```bash
npm run dev       # Start the Vite development server
npm run lint      # Run the TypeScript check
npm run build     # Create the production build
npm run preview   # Preview the production build locally
```

## Project structure

```text
api/                 Optional server-side CafeAI endpoint
src/
  components/
    Auth/            Supabase authentication boundary
    StudentApp/      Student browse, checkout and order screens
    TechCafeDashboard/
                     Kitchen operations interface
    DeliveryPartner/ Delivery workflow interface
    Shared/          Shared UI components
  data/              Demonstration menu and sample data
  lib/               Supabase client and data access
  App.tsx            Application state and portal composition
  main.tsx           Application entry point
.github/
  workflows/ci.yml   Type-check and production-build workflow
```

## Architecture notes

Supabase is the single authentication and application-data provider. The duplicate Firebase integration and Firebase deployment workflow have been removed. Client configuration is supplied through environment variables; service-role credentials must never be exposed in browser code.

The app includes local demonstration data so the interface can still be explored when cloud data is unavailable. A successful local build does not prove that Supabase policies, authentication providers, or the CafeAI API are configured correctly.

## Scope and limitations

- No real restaurant, payment gateway, delivery network or campus ordering operation is connected.
- Menu, student and order data are illustrative. Do not enter real student personal information.
- The checkout and tracking screens are prototype flows, not proof of a completed transaction.
- Admin and delivery interfaces are demonstrations and must not be treated as secure operational tools without a full authorization and policy review.

## Before presenting

1. Run `npm install`, `npm run lint` and `npm run build`.
2. Test the main student browse, cart and checkout flows.
3. Verify Supabase Auth and row-level security with test accounts if using a connected backend.
4. Keep screenshots and demo accounts free of real personal information.
5. Describe this accurately as a campus food-ordering prototype on your resume.

## License

No license is currently specified. All rights remain with the repository owner unless a license is added.
