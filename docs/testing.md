# Testing

Use synthetic data only. This repository is a portfolio prototype and must not be used to process real orders.

## Local checks

```bash
npm install
npm run lint
npm run build
```

## Manual smoke test

- Sign in and sign out using a test account.
- Browse the menu and search by item name/category.
- Open a product, change customizations and add it to the cart.
- Update quantities and complete the demo checkout flow.
- Confirm the new order appears in order history and tracking.
- Check student, kitchen and delivery screens using separately provisioned test roles.
- Check loading, empty and backend-unavailable states.
- Test responsive layouts and keyboard navigation.
