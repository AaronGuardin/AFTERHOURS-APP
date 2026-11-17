# AFTERHOURS — Product and agent specs

## Product summary

AFTERHOURS is a responsive storefront concept for discovering and licensing beats from independent music producers. The experience should feel like a polished, dark, music-first marketplace, with beat discovery and preview at its center.

The current phase is **frontend only**. There is no API or backend yet. Build the interface with local mock data and browser state where useful. Keep data access behind small service or hook boundaries so a future API can replace the mock implementation without rewriting the UI. Do not invent a backend contract or claim that purchases, authentication, uploads, or downloads are real.

## Design reference

Use `design/Desktop.png`, `design/Tablet.png`, and `design/Mobile.png` as the visual source of truth. They show one storefront adapted to desktop, tablet, and mobile.

- Near-black and deep-plum surfaces, white text, muted lavender secondary text, violet-to-magenta accents, and small pink highlights.
- Inter Variable is already included. Keep typography clear, with large expressive headings and compact metadata.
- The home page should include a hero search, featured beats, beat discovery/list, genre cards, license options, a producer call to action, footer, and a persistent audio player where the layout permits.
- Adapt navigation and interactions to the viewport. In particular, use the mobile design's compact navigation, stacked sections, license selector, bottom player, and bottom navigation as references.
- Add a theme toggle to the site header on desktop and mobile, even though it is not shown in the design references. Keep the design's dark appearance as the default and make the toggle accessible with a clear label.
- Use existing artwork in `src/assets/images/` when it fits. Do not replace supplied design assets with unrelated imagery.
- Preserve accessible contrast, keyboard operation, semantic landmarks, visible focus, and reduced-motion preferences.

## Current product scope

### First frontend milestone

- Complete the responsive home/storefront layout from the design references.
- Provide sample beats, producers, genres, and license data locally.
- Make search, genre/filter controls, trending/new arrivals, load-more, favorite, cart, and preview controls behave as clear frontend demonstrations. Persist lightweight user choices in browser storage only when that improves the experience.
- Implement a shared beat preview player with play/pause and track selection. Use supplied/local audio only if available; otherwise make the preview state explicit and do not simulate sound as if audio were playing.
- Make license cards/selectors understandable on desktop and mobile.
- Keep English and Burmese translation support in mind; existing i18n setup and locale files are present.
- Ensure routes and empty, loading, and error states are coherent even with local data.

### Later, once a backend exists

Authentication, producer accounts, beat uploads, payment/checkout, license issuance, actual downloads, server-backed favorites/cart, and production search/catalog APIs are future integrations. The frontend has a local demo cart; keep it clearly separate from any future server-backed cart. Leave clean integration points, but do not build fake security or payment flows in the frontend milestone.

## Existing technical foundation

- React 19, TypeScript 6, Vite 8, React Router 8.
- Tailwind CSS 4, shadcn/Radix UI components, Lucide icons, Inter Variable.
- TanStack Query, Axios, Zod, React Hook Form, Zustand, i18next/react-i18next, next-themes, and Sonner are dependencies. Prefer existing tools when they fit; do not add a dependency for a small feature.
- `@/` aliases to `src/` are configured in Vite and TypeScript.
- App entry: `src/main.tsx`; providers: `src/app/provider.tsx`; routes: `src/app/router.tsx`; shared styles: `src/styles/global.css`.
- Feature code is grouped under `src/features/`; shared UI/layout components are under `src/components/`.
- Compose page content sections as `<Section><Container>…</Container></Section>`. `Section` owns the semantic section landmark and vertical spacing; `Container` controls the content width and horizontal padding. Use one `Container` per section, and use `Container` by itself for non-section layout groups such as the navbar or footer.
- Keep app-wide utilities and infrastructure in the singular `src/lib/` folder. Put domain-specific API modules, schemas, hooks, stores, and types inside their owning feature. Add feature subfolders when implementation needs them rather than keeping empty scaffolding directories.
- The shared customer navbar lives under `src/components/layout/navbar/`. It uses a stacked announcement, primary action, and secondary route row inspired by marketplace headers. `NavbarSearch` is a sibling of `NavbarActions` in `Navbar`. The mobile navigation uses the reusable shadcn-style Sheet in `src/components/ui/sheet.tsx`; the Settings popover contains the shared language and theme controls.
- Customer routes are `/`, `/beats`, `/beats/:beatId`, `/producers`, `/genres`, `/pricing`, `/sell`, `/cart`, `/sign-in`, and `/sign-up`, with a not-found page for other paths. The home, catalog, producer, genre, pricing, seller-information, beat-detail, and cart pages use local demo content. Account forms validate input but do not send or store credentials. No marketplace flow uses a backend yet.
- `src/config/env.ts` currently requires `VITE_API_URL` at startup. For the no-backend phase, avoid making the frontend require an API URL just to run; make the mock-data path work without a server.

## Architecture boundaries

- This repository is the customer-facing marketplace frontend.
- The admin dashboard will be a separate application with a separate architecture. Do not add admin routes, admin screens, or admin-specific modules to this customer app as a shortcut.
- Do not decide or introduce the future repository/monorepo arrangement for the admin app unless asked. Keep the customer app's boundaries clean so a separate dashboard can be planned deliberately later.
- The existing folder structure is intentional. Follow its current feature-based organization and established conventions. Do not move, rename, flatten, or recreate folders to impose a different structure. Propose structural changes first and make them only when the user explicitly requests them.
- Treat the user's phased implementation checklist as the status source of truth. A dependency being present in `package.json` does not mean the corresponding product infrastructure is complete.

## Frontend foundation checklist

The user reports Phases 1 and 2 finalized. Preserve the supplied check status for Phases 3–5; do not mark work complete without implementation and review.

### Phase 1 — Core Foundation (finalized)

- [x] Project Structure
- [x] React Router Data Mode
- [x] Theme System
- [x] i18n
- [x] Global Providers

### Phase 2 — Data Infrastructure (finalized)

- [x] TanStack Query
- [x] API Client
- [x] Zod
- [x] React Hook Form
- [x] Environment Validation

### Phase 3 — UI Infrastructure

- [x] Responsive Design System
- [x] Toast Notifications
- [x] Loading States
- [x] Error States
- [x] Empty States
- [x] Reusable UI Components

### Phase 4 — Developer Experience

- [x] ESLint + Prettier
- [x] Path Alias
- [x] Vitest
- [x] React Testing Library
- [x] Playwright
- [x] Git Hooks

### Phase 5 — Marketplace Infrastructure

- [x] Global Audio Player
- [x] Search & Filtering
- [x] Zustand State Management (audio feature store)
- [x] Cart State
- [ ] Favorites
- [ ] Authentication
- [ ] Customer / Admin Separation

### Phase 5.1 — Audio Engine foundation

The customer app's audio feature follows this structure:

```text
src/features/audio/
├── components/
│   └── GlobalAudioPlayer.tsx
├── engine/
│   └── audio-engine.ts
├── store/
│   └── audio.store.ts
└── types/
    └── audio.types.ts
```

The browser audio engine is framework-independent: it owns an `HTMLAudioElement`, media controls, event subscriptions, and a typed immutable snapshot. `audio.store.ts` connects the engine to Zustand and exposes track metadata, playback status, and playback actions. `GlobalAudioPlayer.tsx` renders persistent controls from the shared store and mounts in the customer layout. Audio assets are not currently present, so callers must supply a real preview URL; the player stays hidden until a track is loaded.

Phase 3 infrastructure is in place: responsive design tokens and layout primitives, an app-wide Sonner toaster, shared loading/error/empty components, and existing button/input components. Trigger notifications with Sonner's `toast` API, such as `toast.success(...)` and `toast.error(...)`. Applying these building blocks across the complete storefront remains part of page implementation.

Phase 4 is configured: ESLint/Prettier scripts and config, Vite/TypeScript path aliases, Vitest with jsdom, React Testing Library, Playwright, and Husky with a `lint-staged` pre-commit hook. Unit/component tests live under `src/test/`; browser end-to-end tests live under `tests/e2e/` and use the root `playwright.config.ts`. Vitest excludes `tests/e2e/` so the two test runners do not pick up each other's specs. The Playwright setup starts Vite automatically and runs desktop Chromium, Firefox, WebKit, and mobile Chromium projects. Run browser tests with `npm run test:e2e`; the report is written to `playwright-report/`. Zustand powers the audio and cart feature stores; favorites state has not been implemented. Customer/admin separation means the admin dashboard remains a distinct application; it does not authorize adding admin functionality to this app.

Phase 5.1 currently contains the browser audio engine, shared audio types, Zustand audio store, and persistent global player UI. The player supports play/pause, seeking, volume, mute, playback error feedback, and clearing the active track. A user-provided demo MP3 at `public/audio/demo-preview.mp3` can be loaded from the home page; the global player otherwise remains hidden until a track is selected. Cart state lives in its own feature store.

Search and filtering currently use local sample beats in `src/features/beats/data/mock-beats.ts`. The header search submits to `/beats?q=...`, and the Beats page initializes its search field from that query parameter. The page filters by text, genre, mood, BPM, price, musical key, and license, and sorts by popularity, newest, or price. This is frontend-only and does not call the backend.

The demo cart lives in `src/features/cart/`. Zustand persists its beat items in browser local storage, prevents duplicate beat/license entries, and exposes remove and clear actions. Catalog rows add beats with the available MP3 license at the sample beat price. The navbar cart displays its count, item list, and subtotal. Checkout is unavailable until a backend exists.

## Guidance for AI coding agents

Before changing code:

1. Read this file and `goals.md`, inspect the relevant existing files, and check `git status` so existing user edits are preserved.
2. Treat the design PNGs as requirements, not a mandate to implement every element at once. State any material assumptions in the handoff.
3. Keep the work scoped to the requested milestone. Ask only when an unresolved product choice materially changes the implementation; otherwise use the references and document the assumption.

While changing code:

- Reuse the installed stack and existing conventions. Keep components small and feature-focused; avoid speculative abstractions and backend scaffolding.
- Preserve the established folder structure. Do not reorganize architecture or bring admin dashboard functionality into the customer app.
- Use typed domain data and local fixtures for frontend-only behavior. Clearly label demo-only behavior in code where it could be mistaken for a real transaction or service.
- Keep visual changes aligned with the desktop, tablet, and mobile references. Check responsive behavior and accessible interaction states when asked to verify.
- Do not expose secrets or add credentials. Never put private keys or trusted payment/auth logic in client code.
- Do not overwrite unrelated or uncommitted work. Avoid destructive Git operations.

When handing work back:

- Summarize the files and behavior changed, assumptions, and known limitations.
- Report checks actually run and their result. Do not claim checks that were not run.
- Do not add tests or run them unless the user asks. The project's available checks are `npm run build` and `npm run lint`.

## Product decisions still open

- Is the marketplace primarily for beat buyers, producers, or both?
- Which actions should be fully interactive in the first demo (cart, favorites, audio preview, search/filter)?
- Are the displayed beat/license prices and usage limits fixed product requirements or illustrative design content?
- Should the player and mobile bottom navigation remain visible across all routes?
- What audio preview files and final brand assets are available?

Until answered, use the design content as illustrative sample data and keep the frontend easy to revise.
