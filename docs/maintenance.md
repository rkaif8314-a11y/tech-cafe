# Maintenance policy

Tech Cafe is maintained as a portfolio prototype. Keep its scope small and do not add production operations unless there is a clear learning objective.

## Before merging

- Run `npm install`.
- Run `npm run lint`.
- Run `npm run build`.
- Test the student browse, cart, checkout and order-history flows.
- If Supabase is enabled, test with synthetic accounts and verify RLS policies.
- Keep credentials and personal data out of source code, commits, screenshots and issue reports.

## Scope control

Do not add real payments, live delivery dispatch, campus identity verification or production customer support. Clearly label simulated behavior.
