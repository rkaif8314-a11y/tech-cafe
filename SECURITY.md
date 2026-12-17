# Security notes

Tech Cafe is a portfolio prototype, not an approved campus service. Do not use it to collect real student identity, contact, hostel, room, payment or order information.

- Keep Supabase publishable configuration in environment variables.
- Never expose Supabase service-role keys or other server credentials in browser code.
- Enforce access with Supabase Row Level Security (RLS); UI role checks are not authorization.
- Keep the OpenAI API key server-side in the deployment environment. Do not prefix it with `VITE_`.
- Use synthetic accounts and data when testing or recording screenshots.
- Rotate any credential that has ever been committed as a secret, even if it is later removed from the current source tree.
- Review the complete Git history before making the repository public if credentials or personal data may have been committed.

## Incident response

If a credential is exposed, revoke or rotate it before investigating. Review Supabase authentication logs, RLS policies, deployment environment variables and any affected commit or deployment. Do not publish student contact, hostel, room or order details in issues or screenshots.
