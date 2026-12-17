# Security policy and configuration notes

Tech Cafe is a portfolio prototype. Do not use it with real student, payment, or delivery information until the complete authentication-to-database authorization path has been reviewed and tested.

## Credentials

- Never commit Firebase service-account credentials, Supabase service-role keys, OpenAI API keys, or other server-side secrets.
- `VITE_*` variables are bundled into browser code. Only use publishable client values there.
- Firebase web configuration in `src/firebase.ts` is client configuration, not an admin credential. Restrict authorized domains and API usage in the Firebase/Google Cloud project.
- Keep `OPENAI_API_KEY` server-side for the CafeAI function. Do not rename it to a `VITE_*` variable.
- Rotate any credential that was actually exposed as a secret, even if it is later removed from the repository.

## Authentication and data access

- The active sign-in gate uses Firebase Authentication and stores profile documents in Firestore.
- The application data adapter in `src/lib/supabaseRest.ts` uses Supabase for menu, order, and delivery records.
- Keep Firestore Security Rules and Supabase Row Level Security enabled. Review access policies for every table and operation; hiding a UI control is not authorization.
- Do not store real student phone numbers, hostel/room details, or order histories in public demo data, screenshots, or issue reports.

## Reporting a vulnerability

Do not publish credentials or personal data in a public issue. Contact the repository owner privately with a concise description and reproduction steps.

## Incident response

1. Revoke or rotate the affected credential.
2. Review relevant provider logs and access policies.
3. Identify affected deployments and data.
4. Record the remediation without including secrets or personal data.
