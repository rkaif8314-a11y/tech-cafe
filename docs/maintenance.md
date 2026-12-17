# Maintenance guide

Tech Cafe is a focused campus-cafe prototype. Preserve the current working student, cafe-admin, and delivery flows; avoid expanding it into a marketplace-scale application.

## Before changing a feature

1. Trace the screen from `src/App.tsx` to its component and data adapter.
2. Check whether the feature uses local demo data, Supabase persistence, Firebase Authentication/Firestore, or the optional CafeAI API.
3. Search for every import and call site before removing a component, helper, dependency, or environment variable.
4. Keep loading, empty, offline, and error states understandable.
5. Do not replace Firebase or Supabase integrations as part of routine cleanup.

## Before merging

- Run `npm install`, `npm run lint`, and `npm run build`.
- Test the changed student/admin/delivery paths in the browser.
- Check both configured-cloud and demo/offline behaviour when data access changes.
- Review Firestore rules and Supabase RLS policies when data access changes.
- Confirm CafeAI still reports a useful configuration error when its server-side key is absent.
- Check mobile layout, keyboard navigation, and form error states.

## Scope discipline

Prefer removing genuinely unused code and duplicate tooling over deleting a complete user workflow. Keep the feature set small enough to explain and maintain. Update the README whenever the actual behaviour or setup changes.
