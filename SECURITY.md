# Security notes

- Keep Supabase publishable credentials in deployment environment variables rather than source files.
- Never place Supabase service-role keys, Firebase Admin credentials, or other server secrets in browser code.
- Keep Firestore and Supabase row-level/security policies enabled in production.
- Treat student identity, contact, hostel/room, order, and delivery information as private data.
- Rotate any credential that has ever been committed as a secret, even if it is later removed from the source tree.

## Incident response

- If a credential is exposed, revoke or rotate it before investigating further.
- Preserve the affected commit or deployment reference for auditing.
- Review Supabase and Firestore access policies when a new data path is introduced.
- Avoid including student contact, hostel, room, or order details in public issue reports.
