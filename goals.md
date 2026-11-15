# AFTERHOURS — Goals and roadmap

## Product vision

Help artists quickly find a beat that fits their sound, understand its license, and connect with independent producers through a distinctive, trustworthy storefront.

The customer marketplace and admin dashboard are separate products with separate architectures. This project is the customer-facing frontend. Admin dashboard implementation belongs in its own application when that work begins.

## Goals for the current phase

1. Turn the supplied desktop, tablet, and mobile concepts into a cohesive responsive React experience.
2. Make beat discovery the clearest path through the product: browse, search/filter, preview, compare, and understand licensing.
3. Make the interface feel polished and consistent, with reusable page layout, beat cards/list rows, filters, license presentation, and shared player controls.
4. Keep the application runnable without a backend, API URL, credentials, or external service account.
5. Keep domain data and UI boundaries ready for future backend integration without implementing speculative APIs.
6. Preserve the foundation already in `package.json`, including routing, styling, form, query, state, and localization tools where appropriate.
7. Continue the user's implementation checklist without changing its phase order or marking unchecked work complete prematurely.
8. Preserve the established folder structure and feature boundaries; make structural changes only when explicitly requested.
9. Include an accessible theme toggle in the header while retaining the reference design's dark default appearance.

## Non-goals for this phase

- A production backend, database, or API contract.
- Real user authentication, account security, payment processing, checkout, or license enforcement.
- Producer onboarding, upload/storage pipelines, moderation, or admin tools.
- Real catalog scale or search analytics.
- Claiming audio playback, downloads, or purchases work when no corresponding local asset/service exists.

## Suggested milestones

Use the following user-defined phases as the authoritative foundation roadmap. Phases 1 and 2 are finalized. Phase 3 infrastructure is implemented; Phases 4 and 5 remain planned work.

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

- [ ] Global Audio Player
- [ ] Search & Filtering
- [ ] Zustand State Management
- [ ] Cart State
- [ ] Favorites
- [ ] Authentication
- [ ] Customer / Admin Separation

### Phase 5.1 — Audio Engine foundation

- [x] Define audio feature folder boundaries
- [x] Implement framework-independent browser audio engine
- [x] Define shared audio engine snapshot/listener types
- [ ] Build global player UI
- [ ] Add Zustand audio store (deferred until the user starts Zustand)

The admin dashboard must be architecturally separate from this customer-facing application. The checklist does not prescribe its repository or deployment arrangement; leave that choice open until the user defines it.

### 1. Storefront shell

- Responsive header/navigation and footer.
- Shared container and section spacing, color/type tokens, and mobile layout behavior.
- Home page sections composed in the order shown by the references.

### 2. Local discovery experience

- Typed local beat fixtures using the fields required by the design (title, producer, genre, mood, BPM, key, duration, artwork, price, and preview availability).
- Featured cards and discovery list with functional client-side search, filters, sorting tabs, and load-more behavior.
- Honest empty and no-results states.

### 3. Buyer interactions

- A shared preview-player state and controls, wired to local audio only if assets exist.
- Favorites and cart demo state with visible counts/feedback.
- License selection that updates the displayed option and price; no real checkout.

### 4. Fit and finish

- Responsive and keyboard-accessible interactions.
- English/Burmese copy coverage for user-facing controls.
- Loading/error states appropriate to the chosen local-data approach and clean seams for future services.

## How to measure progress

- Each milestone can be reviewed against `design/Desktop.png`, `design/Tablet.png`, and `design/Mobile.png` at the corresponding viewport sizes.
- The app starts and builds without backend configuration.
- Core discovery interactions behave consistently with local data and make their state visible.
- No user-facing control implies an unavailable backend capability is already real.
- Changes fit the existing project structure and do not discard unrelated working-tree edits.

## Working assumptions

- The supplied designs are the initial product direction, while specific catalog figures and pricing may be examples until confirmed.
- English and Burmese are the current locale targets, based on the existing translation files.
- The first deliverable is a frontend prototype, not a launch-ready marketplace.
