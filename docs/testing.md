# Testing guide

The repository currently provides a TypeScript check and a production build; it does not yet include an automated browser or unit-test suite.

## Automated checks

```bash
npm install
npm run lint
npm run build
```

## Manual smoke test

### Authentication

- Create a student account using Firebase Authentication.
- Complete the required profile fields and confirm the profile is saved.
- Sign out and sign in again.
- Test password reset and Google sign-in only when those providers are enabled in Firebase.

### Student flow

- Browse and search the menu.
- Open an item, change customizations, and add it to the cart.
- Update quantities and remove an item.
- Complete the checkout flow and inspect order tracking/history.
- Refresh the page and confirm the app returns to a usable state.

### Cafe operations

- Open the admin portal with an account that has the correct role.
- Review the order queue.
- Change an order status.
- Add/remove a menu item and toggle stock availability.
- Check the inventory and analytics screens.

### Delivery workflow

- Review available delivery tasks.
- Accept a task, inspect the active delivery screen, and complete or reject the task.
- Check the delivery profile/earnings view.

### Optional integrations and failure states

- With Supabase configured, confirm menu/order/task reads and writes against the expected schema and RLS policies.
- Without Supabase configuration, confirm the bundled demo data remains visible and the app does not render a blank screen.
- With no `OPENAI_API_KEY`, confirm CafeAI displays a clear unavailable/configuration message.
- With a valid server-side key on a compatible deployment, test a menu-grounded recommendation.
- Check loading, empty, network-failure, and permission-denied states for any changed path.

> The admin and delivery checks require valid role assignments and provider-side permissions. Do not treat a successful UI navigation test as proof that backend authorization is secure.
