# 02 — Frontend Architecture

## 1. Current stack (as built)

| Concern | Tool | Notes |
|---------|------|-------|
| Framework | **React 19** | `StrictMode`, function components, hooks only |
| Build/dev | **Vite 6** | `npm run dev` → port 3000, host 0.0.0.0 |
| Language | **TypeScript ~5.8** | `lint` = `tsc --noEmit` (no ESLint configured) |
| Styling | **Tailwind CSS v4** | via `@tailwindcss/vite`; tokens in `@theme` block |
| Animation | **Motion** (`motion/react`) | page transitions, progress bars, confetti |
| Icons | **lucide-react** | |
| Fonts | Space Grotesk (display), Hanken Grotesk (body) | loaded from Google Fonts in `index.css` |
| State | React `useState` + `localStorage` | no store, no server state, no router |

Unused-but-installed: `express`, `dotenv`, `tsx`, `@types/express`,
`@google/genai` (declared, never imported).

## 2. Current structure

```
index.html                 → mounts /src/main.tsx into #root
src/
  main.tsx                 → React root (StrictMode)
  App.tsx                  → app shell + view router (useState, not a real router)
  index.css                → Tailwind import + @theme tokens + font import
  Theme.ts                 → JS object mirror of the theme (partly redundant)
  types.ts                 → domain types (Review, Drill, PlayerInfo, ParentView)
  dataStore.ts             → MOCK data (player, drills, reviews, parent view)
  components/
    UploadScreen.tsx       → stroke picker + fake upload/analysis
    FeedbackScreen.tsx     → scorecard + SVG skeleton morph + drill
    ProgressScreen.tsx     → player scoreboard + parent view (tabbed)
    DrillLibraryScreen.tsx → searchable kid drill library
    SharedComponents.tsx   → Card, Button, ProgressBar, ScoreRing
```

### View routing today
`App.tsx` holds `currentView: 'upload' | 'feedback' | 'progress' | 'drills'` in
state and conditionally renders one screen inside `<AnimatePresence>`. There is
**no URL routing** — you can't deep-link or refresh into a view.

### State flow today
- `App.tsx` owns `accumulatedPoints` (XP), `streakDays`, `activeStroke`.
- Children get callbacks (`onAddPoints`, `onRecordPractice`, `onIncrementStreak`).
- `localStorage` persists streak, completed drills, parent ribbon, last-practice
  date.
- `MOCK_*` constants are imported directly into components as if they were the
  current user's data.

## 3. Design system (worth preserving)

**Palette ("clay court"):**
- `court-bg` #E8E2D2 (cream), `court-card` #FCFAF4, `court-cardAlt` #F3EFE3
- `court-ink` #1B2A20 / `inkSoft` #4F5C52 / `inkFaint` #8B9189 (text ladder)
- `court-brand` #235E43 (court green) / `brandDeep` #1A4A34
- `court-accent` #D9603A (terracotta — primary CTA) / `accentSoft`
- `court-lime` #C2DE4F (highlight) / `court-good` #2E7D52 (success)

**Type:** Space Grotesk (display/headers), Hanken Grotesk (body).

**Primitives:** `Card`, `Button` (primary/secondary/accent/success), `ProgressBar`,
`ScoreRing`. Reuse these; don't hand-roll new ones.

⚠️ **Redundant theming:** colors are defined twice — as a JS object in `Theme.ts`
*and* as CSS tokens in `index.css @theme`. Components mostly use the Tailwind
tokens; `THEME` is imported but unused in a couple of files. **Consolidate to one
source** (recommend: CSS `@theme` tokens only; delete or auto-generate `Theme.ts`).

## 4. Target architecture (where we take it)

### 4.1 Add real routing
Introduce a router (React Router or TanStack Router) so views are URLs:
`/upload`, `/analysis/:id`, `/progress`, `/drills`, plus auth routes
(`/login`, `/onboarding`) and `/settings`. Enables deep links, back button,
parent-vs-child route guards.

### 4.2 Add a server-state layer
Adopt **TanStack Query** (react-query) for all data fetching/caching/mutations
against the new backend (analyses, profile, history, drills). Keep React state
for UI-only concerns. Kill direct `MOCK_*` imports — components consume hooks like
`useAnalysis(id)`, `usePlayerProfile()`, `useDrills()`.

### 4.3 Real upload + async analysis UX
Replace the `setTimeout` theater with:
- a real upload (resumable/multipart to object storage or via our API),
- a created `analysis` record in `pending` state,
- polling or a subscription that flips the UI to `complete` (or `failed`) when
  the AI result lands. Keep the lovely loading animation — just drive it from real
  status.

### 4.4 Single source of truth for content
Merge the three drill lists into one source (DB table or one typed module the
backend owns). Components read drills from one place.

### 4.5 Auth-aware shell
The shell needs: logged-out state, parent vs. child context, and a real
parent/child boundary (not a local tab). The "Parent view" becomes a separate
authenticated experience.

### 4.6 Quality gates to add
- ESLint + Prettier + a CI check (`tsc`, lint, tests)
- Vitest + React Testing Library for components and hooks
- Error boundaries + real loading/empty/error states
- Accessibility pass (labels for emoji/icon buttons, keyboard nav, contrast,
  slider alternative)

## 5. What to keep vs. change

| Keep | Change |
|------|--------|
| The whole visual design + tokens | Two-place theming → one source |
| `SharedComponents` primitives | `useState` view routing → real router |
| The kid-friendly microcopy/voice | Direct `MOCK_*` imports → data hooks |
| The interaction patterns (morph slider, dual view, drill linkage) | 3 drill lists → 1 |
| TypeScript + modern build | Business logic in `App.tsx` → state/server layer |
