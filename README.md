# Tech Cafe

A campus-focused digital experience for discovering food, cafes, and useful student services.

## 🚀 Overview

Tech Cafe explores a simple way for students to discover campus food and cafe options through a modern web interface.

## 🛠️ Tech Stack

- React
- TypeScript
- Vite
- Modern CSS

## 🛠️ Run Locally

```bash
npm install
npm run dev
```

## 📦 Production Build

```bash
npm run build
```

## 📌 Project Status

Tech Cafe is an actively developed student-focused project and can be expanded with menus, locations, availability, reviews, and other campus utilities.

---

**Built with React, TypeScript, Vite, and modern web technologies.**


## User Roles

The project can evolve around three practical campus roles: students who discover and order items, delivery partners who manage assigned deliveries, and administrators who manage catalog and operational information. Authorization should be enforced server-side rather than relying only on hidden UI controls.


## Architecture Notes

A production version should keep presentation components separate from authentication, data access, and order-management logic. External service credentials belong in environment configuration. Network requests should expose explicit loading, success, and failure states so a temporary backend problem does not leave the interface appearing frozen. Cloud-backed mutations use rollback behavior when persistence fails, so the UI does not silently present an unsaved change as durable data.


## Release Checklist

- Install dependencies from the committed lockfile.
- Run the production build.
- Verify authentication and role routing.
- Exercise the main browse and order flows.
- Confirm environment variables are configured in the deployment platform.
- Check that no private credentials are present in source files.
