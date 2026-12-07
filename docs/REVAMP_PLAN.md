# Nota 2.0 — Revamp Plan

## Direction

Rebuild Nota as a genuine single-page application (SPA) with Laravel handling the server-side application and React rendering the interface through Inertia.js. Keep navigation, note selection, search, filtering, and editor interactions client-side; avoid full-page reloads during normal app use. Server-render the initial Inertia response for a fast first paint and progressive reliability.

## Design brief

Use Google Keep as the product-usability reference, not as a visual copy:
- Notes-first workspace with a responsive masonry-like card grid.
- Compact left navigation for Notes, Pinned, Archive, and Trash.
- A prominent quick-capture composer that expands into the full editor.
- Warm paper-like surfaces, restrained color-coded note cards, generous whitespace, rounded corners, and clear typography.
- Search, sorting, labels, pinning, and sharing should be easy to reach.
- Light and dark themes with accessible contrast.

Use unslop.site as a design-reference library. The direction should combine the clarity of minimalist software interfaces, the warmth of editorial/paper-inspired layouts, and selective motion references. Avoid generic gradient-heavy SaaS dashboards, excessive glass blur, noisy decoration, and animation that slows down writing.

Reference library: https://unslop.site/

## Stack

- Laravel 12 (PHP 8.2+)
- React with Inertia.js for SPA navigation and server-driven page props
- Vite
- Tailwind CSS
- Framer Motion for restrained transitions and micro-interactions
- Lucide icons

## Existing functionality to preserve

Repository inspection found existing support for:
- Username/password registration and login
- Password recovery using a security question
- Create, edit, and delete notes
- Note titles and tags
- Pinning
- Public note links
- Note version history and restore
- Import and export

These behaviours must be accounted for before retiring the legacy PHP endpoints.

## Migration and safety requirements

1. Keep `main` unchanged; all work happens on the `revamp` branch.
2. Do not discard existing note or account data. Inspect deployed schema and provide a tested migration/import path before changing authentication or database structure.
3. Do not commit credentials, local environment files, or production database dumps.
4. Use Laravel validation, CSRF protection, authorization policies, hashed credentials, and rate limiting.
5. Scope every note query and mutation to the authenticated owner.
6. Preserve public sharing only through unguessable tokens, with explicit revoke support.
7. Add automated tests for authentication, note ownership, CRUD, pinning, sharing, version history, and import/export.
8. Respect `prefers-reduced-motion`; keep animations subtle and the editor responsive on low-powered mobile devices.

## Delivery phases

- [ ] Establish the Laravel + Inertia + React application skeleton and development workflow.
- [ ] Implement a responsive notes-first SPA shell and visual design system.
- [ ] Port authentication with a compatibility plan for existing username-based accounts.
- [ ] Port note CRUD, tags, pinning, search, sorting, and autosave.
- [ ] Port public sharing and note version history.
- [ ] Add archive/trash, recovery, and import/export improvements.
- [ ] Add automated tests, CI, migration documentation, and deployment instructions.

## Acceptance criteria

- Normal navigation and note interactions do not trigger full-page reloads.
- The interface works on mobile and desktop, with keyboard access and accessible contrast.
- Existing account and note data can be migrated without loss.
- All private note operations enforce ownership server-side.
- Core flows pass automated tests before the legacy implementation is retired.
