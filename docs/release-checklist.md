# Portfolio release checklist

This checklist is for publishing a portfolio snapshot, not launching a live campus service.

- [ ] Confirm the README describes the prototype accurately.
- [ ] Confirm all screenshots and sample records use synthetic data.
- [ ] Run `npm install`, `npm run lint` and `npm run build`.
- [ ] Verify no credentials or private environment files are committed.
- [ ] Review Supabase RLS and authentication settings if the hosted demo is enabled.
- [ ] Disable unused deployment targets and remove stale environment variables.
- [ ] Confirm the public demo clearly states that real orders and payments are not supported.
