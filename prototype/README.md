# Nota revamp — UI prototype

This is the first frontend slice of the Nota rebuild. It is a Vite + React SPA prototype used to establish the notes-first interaction model and visual system before wiring it to Laravel.

## Run locally

```sh
cd prototype
npm install
npm run dev
```

## Current scope

- Responsive notes-first layout with compact workspace navigation
- Masonry-style note grid, quick capture, create/edit, search and pin toggle
- Light/dark appearance
- Subtle layout transitions with reduced-motion CSS support
- Local in-memory sample notes only

## Not implemented yet

This prototype does not authenticate, persist notes, or call the legacy PHP API. The next phase is the Laravel 12 + Inertia integration and a tested compatibility layer for the existing MySQL `users`, `notes`, and `note_versions` tables. Do not point production traffic at this prototype.
