# 00 — Codebase Review

**Reviewer:** Claude (co-producer support)
**Date:** 2026-06-04
**Commit reviewed:** `668d98b` (feat: initialize Junior Tennis Coach application)
**Verdict:** Strong design prototype, **not** a working product. ~0% of the
advertised "AI" is real. Excellent bones to build on.

---

## 1. What this app is today

A single-page React app ("Junior Tennis Coach") exported from **Google AI
Studio**. A junior player or parent can:

- Pick a stroke (forehand / backhand / serve) and "upload" a swing video
- Watch a slick fake analysis animation
- See a scorecard (overall + 4 sub-metrics), a biomechanics skeleton overlay
  with a Junior-vs-Pro morph slider, written feedback, and a prescribed drill
- Browse a kid-friendly drill library
- Earn XP, keep a practice streak, unlock badges
- Switch to a **Parent view** to send "shoutouts" and award digital ribbons

It looks like a finished product in screenshots. It is not one.

---

## 2. The single most important fact

**There is no backend and no real AI. None.**

- `@google/genai` is in `package.json` and `metadata.json` declares
  `MAJOR_CAPABILITY_SERVER_SIDE_GEMINI_API`, but **the SDK is never imported or
  called anywhere in `src/`.**
- The uploaded video file is **never read**. In
  [`UploadScreen.tsx`](../src/components/UploadScreen.tsx), `processVideoFile`
  validates type/size, then fakes the duration with `Math.random()`.
- The "analysis pipeline" is four `setTimeout` calls that swap status strings
  ("Extracting anatomical keypoints…") over ~2.4 seconds, then routes to a
  feedback screen.
- All feedback, scores, drills, and the skeleton overlay are **hardcoded** in
  [`dataStore.ts`](../src/dataStore.ts). A forehand always scores 72. A serve
  always scores 65. The skeleton coordinates are fixed SVG points, not derived
  from any video.

This isn't a criticism of the author — it's exactly what AI Studio produces: a
clickable concept. But it means **the core value proposition (real swing
analysis) is 100% still to be built.** Everyone working on this needs to share
that understanding from day one.

---

## 3. What's genuinely good

These are real strengths we should preserve:

1. **Design quality is high.** Cohesive "clay-court" palette (terracotta + court
   green + cream), consistent typography (Space Grotesk / Hanken Grotesk), good
   spacing, thoughtful microcopy. This is a sellable look.
2. **The design system is centralized.** Colors and fonts live in one place
   ([`Theme.ts`](../src/Theme.ts) + `@theme` block in
   [`index.css`](../src/index.css)) and are exposed as Tailwind tokens
   (`court-accent`, `court-ink`, etc.). Easy to re-skin.
3. **Reusable primitives exist.** `Card`, `Button`, `ProgressBar`, `ScoreRing`
   in [`SharedComponents.tsx`](../src/components/SharedComponents.tsx) are clean
   and typed.
4. **Modern, current stack.** React 19, Vite 6, Tailwind v4, TypeScript, Motion.
   No legacy baggage.
5. **TypeScript types are modeled** ([`types.ts`](../src/types.ts)) — `Review`,
   `Drill`, `PlayerInfo`, `ParentView` give us a head start on the data model.
6. **The interaction design is thought-through.** The Junior-vs-Pro morph slider,
   the prescribed-drill linkage, the parent/child dual view, the gamification
   loop — these are good *product ideas*, already prototyped. The hard part
   (knowing what to build) is partly answered.

---

## 4. What's wrong / risky (ordered by severity)

### 🔴 Blockers for shipping
- **No real AI analysis.** The entire premise is faked. (§2)
- **No backend, no persistence, no accounts.** State is React memory +
  `localStorage` keys (`junior_tennis_streak_days`, `..._completed_drills`,
  `..._parent_ribbon`, `..._last_practice_date`). Clear your browser → all
  progress gone. No multi-device, no real parent↔child link.
- **No auth.** "Parent view" and "Player view" are just a local tab toggle on the
  same screen — there is no separate parent account, no linking, no privacy
  boundary. For a product aimed at **children**, this is both a feature gap and a
  legal one (COPPA / GDPR-K — see PRD §7).
- **Privacy/compliance unaddressed.** Uploading videos of minors to an AI service
  has real legal weight. Nothing here handles consent, retention, or deletion.

### 🟠 Correctness / honesty issues
- **The streak counter is fake-by-design.** In
  [`App.tsx`](../src/App.tsx) `recordPracticeToday()` increments the streak on
  *every* practice action, even multiple times the same day, and even if a day
  was skipped — the comment literally says *"immediate gratification."* It also
  starts at a hardcoded `2`. XP starts at a hardcoded `140`. Fine for a demo;
  dishonest in a shipped product, and kids/parents will notice.
- **Two separate, unsynced drill lists.** `ProgressScreen` has its own
  `OFFLINE_DRILLS` array; `DrillLibraryScreen` has a different
  `KIDS_DRILLS_LIBRARY`; `dataStore.ts` has a third `MOCK_DRILLS`. Three sources
  of truth for "drills." These will drift.
- **"Completed Today" never resets.** `completedDrills` is persisted forever; the
  label says "Completed Today" but there's no date logic, so it's permanent.
- **Player profile is a global constant.** `MOCK_PLAYER` (name "Junior Player",
  age 11) is imported directly into components. There's no concept of *the
  current user*.

### 🟡 Code-quality / maintainability
- **Business logic lives in `App.tsx`** (XP rewards, streak rules). Should move to
  a state layer / hooks / backend.
- **`THEME` is imported but unused** in `FeedbackScreen` and `ProgressScreen`
  (styling actually comes from Tailwind tokens). Dead import — and a sign the two
  theming systems (`Theme.ts` object vs. CSS `@theme`) are redundant. Pick one.
- **Lots of inline magic numbers** — XP values (`10/15/20/25/30`), score
  thresholds, the SVG skeleton coordinates — scattered across components.
- **No tests, no linting beyond `tsc --noEmit`, no CI.**
- **No error boundaries, no loading/error states** for anything real (because
  nothing is real yet).
- **Leftover scaffolding:** `express`, `dotenv`, `tsx`, `@types/express` are in
  deps but unused; `clean` script references a `server.js` that doesn't exist.
- **`.env.example` references AI-Studio-injected vars** (`GEMINI_API_KEY`,
  `APP_URL`) that won't exist outside AI Studio — a real deployment needs its own
  secrets strategy.
- **Accessibility gaps:** emoji used as meaningful UI without labels, some
  color-only status indicators, the morph slider has no keyboard-friendly text
  alternative. Fixable, worth a pass before launch.

---

## 5. What's missing entirely (product surface area not yet built)

- Real video upload + storage pipeline
- Real Gemini (or other CV) swing analysis
- User accounts, parent/child account linking, onboarding
- A real database and history (so "progress" means something over weeks)
- Player profile creation/editing (age, hand, skill, goals)
- Notifications / reminders (streaks only matter if you're nudged)
- Settings, account deletion, data export (compliance)
- Any payments/monetization, if that's the plan
- Analytics / observability
- Empty states, error states, offline states for real data

---

## 6. Bottom line & recommended posture

This is a **great front-end starting point and a clear product concept**, wrapped
around a **completely hollow core**. That's actually a good position to be in:
the expensive-to-design part (what it should look and feel like) is largely done,
and we get to build the engine underneath without fighting legacy code.

**Recommended sequence** (full version in [05-ROADMAP.md](05-ROADMAP.md)):
1. Lock the product decisions (PRD §7) — who's it for, real-time vs. async
   analysis, monetization, platform.
2. Stand up auth + a database; make "a user" and "progress" real.
3. Replace the faked upload→analysis path with one genuine Gemini call on one
   stroke. Prove the core loop end-to-end before polishing.
4. Make the gamification honest (real streaks/XP from real events).
5. Compliance pass (minors' data) **before** any public launch.
6. Harden, test, instrument, ship.

The thing to resist: polishing more UI before the core analysis loop is real. The
UI is already ahead of the product. The next dollar of effort belongs in the
backend.
