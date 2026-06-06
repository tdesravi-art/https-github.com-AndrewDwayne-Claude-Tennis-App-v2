# 05 — Roadmap to Shippable

Goal: take the app from **clickable prototype** → **real, usable product** →
**publicly shippable**. Ordered so the riskiest, most valuable thing (real
analysis) is proven early, and compliance gates launch.

> The golden rule: **don't polish more UI until the core analysis loop is real.**
> The UI is already ahead of the product.

---

## Phase 0 — Align & decide (days, not weeks)
**Outcome:** shared understanding + the PRD §7 decisions answered.
- [ ] Confirm with the author: vision, must-haves, what success looks like.
- [ ] Answer the 🟡 OPEN DECISIONS (buyer/model, monetization, latency, engine,
      platform, age range, video retention, coach tier).
- [ ] Pick the backend (recommend Supabase to start) and analysis engine
      (recommend Gemini-first, async).
- [ ] Decide platform (recommend mobile-first responsive/PWA).
**Definition of done:** PRD §7 has no unanswered 🟡; stack chosen.

## Phase 1 — Make "a user" and "progress" real
**Outcome:** accounts + persistence; kill the mock identity.
- [ ] Stand up backend (auth, DB, storage) per [03](03-BACKEND-DESIGN.md)/[04](04-DATA-MODEL.md).
- [ ] Parent signup/login; create a child `player` profile (replaces `MOCK_PLAYER`).
- [ ] Front-end: add router + TanStack Query; replace `MOCK_*` imports with hooks.
- [ ] Migrate `localStorage` state → DB ([04 §4](04-DATA-MODEL.md)).
- [ ] Make XP/streak **honest** (server-computed from `practice_log`).
**DoD:** a real account can log in on two devices and see the same profile; streak
math is correct across day boundaries.

## Phase 2 — Real core loop on ONE stroke 🔴 (the make-or-break phase)
**Outcome:** a genuine analysis end-to-end, even if narrow.
- [ ] Real video upload → private storage (signed URLs).
- [ ] Async `analysis` job: forehand only, Gemini engine, schema-validated output.
- [ ] Drive the existing loading UI from real job status (keep the nice animation).
- [ ] Render the real `Review` in `FeedbackScreen` (it already fits the type).
- [ ] Validate quality with real swing videos — is the feedback *correct and
      useful*? Iterate the prompt/engine until yes.
**DoD:** upload a real forehand clip → get a correct, kid-appropriate analysis +
drill, persisted to history. **This is the moment the product becomes real.**

## Phase 3 — Breadth + honest gamification
**Outcome:** the full loop across strokes, decorations made real.
- [ ] Backhand + serve analysis.
- [ ] History + trend view (scores over time).
- [ ] Single drill source of truth; drill completion with real "today" reset.
- [ ] XP/level/badges from real events; remove all hardcoded `140`/`2` seeds.
- [ ] Parent experience as a real linked account (not a local tab): real
      shoutouts + ribbons persisted and shown to the child.
**DoD:** every number on screen traces to a real event in the DB.

## Phase 4 — Compliance & trust 🔴 (gates public launch)
**Outcome:** legally launchable for a product used by children.
- [ ] Verifiable parental consent at onboarding (COPPA); GDPR-K if EU.
- [ ] Privacy policy + terms; clear data-retention statement.
- [ ] Video retention policy implemented (delete-after-analysis or explicit keep).
- [ ] Data export + one-click hard delete (cascades videos + rows).
- [ ] Human/legal review.
**DoD:** a parent can consent, see exactly what's collected, and delete everything;
counsel has signed off.

## Phase 5 — Harden & ship
**Outcome:** production-ready.
- [ ] ESLint/Prettier + CI (tsc, lint, tests); Vitest coverage on core logic.
- [ ] Error boundaries, loading/empty/error states everywhere real data flows.
- [ ] Accessibility pass (labels, keyboard, contrast, slider alternative).
- [ ] Observability: error tracking, analysis latency/cost/success dashboards,
      alerts on failure/cost spikes.
- [ ] Rate limits + plan quotas; abuse/content safety on uploads.
- [ ] Mobile QA on real devices (filming courtside is the real use case).
- [ ] Beta with a handful of real families; measure activation + improvement.
**DoD:** green CI, monitored prod, a successful closed beta.

## Phase 6 — Fast-follow (post-launch)
- Real skeleton overlay from actual video (pose engine) — make the morph slider
  truthful.
- Push/email streak reminders.
- Multiple children per parent.
- Coach tier (roster, assign, review) — if B2B is in the model.
- Monetization surfaces (paywall/quota UX).

---

## Sequencing rationale
- **Risk-first:** Phase 2 proves the only thing that can kill the product (is the
  AI actually useful?) before we invest in breadth.
- **Honesty-first:** fake streaks/scores are fine in a demo, toxic in a shipped
  kids' app — fixed in Phases 1 & 3.
- **Compliance gates launch, not features:** we can build in parallel, but Phase 4
  must be done before any public release.

## Suggested working agreement (matches Ted's standing prefs)
- One vertical slice at a time; failing test → green impl → verify against a
  deployed URL → commit.
- Keep these docs current as decisions land; don't let the plan live in chat.
