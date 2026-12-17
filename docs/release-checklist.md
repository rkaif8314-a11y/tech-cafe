# Release checklist

## Code and build

- [ ] Review the complete diff and remove temporary/debug code.
- [ ] Run `npm install`.
- [ ] Run `npm run lint`.
- [ ] Run `npm run build`.
- [ ] Review the latest GitHub Actions run for the branch being released.

## Product smoke test

- [ ] Firebase sign-up/sign-in, profile completion, sign-out, and password reset work.
- [ ] Student browse, search, cart, checkout, and order status screens work.
- [ ] Admin order/menu/stock screens work for an authorized account.
- [ ] Delivery task screens work for an authorized account.
- [ ] Demo/offline fallback remains usable.
- [ ] CafeAI behaviour is checked if the API route is enabled.

## Provider configuration

- [ ] Firebase Authentication providers and authorized domains are configured.
- [ ] Firestore Security Rules are deployed and reviewed.
- [ ] Supabase schema and Row Level Security policies match the data adapter.
- [ ] Server-side CafeAI environment variables are configured only when needed.
- [ ] No service-role, admin, or API secret is committed.

## Documentation and deployment

- [ ] README and environment-variable examples match the code.
- [ ] Vercel and/or Firebase Hosting settings match the intended target.
- [ ] Confirm the deployed app does not expose real student or operational data.
