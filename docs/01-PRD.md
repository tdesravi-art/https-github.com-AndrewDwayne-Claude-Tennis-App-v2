# 01 — Product Requirements (PRD)

**Status:** Draft v0.1 — reverse-engineered from the prototype. Needs the
author's vision folded in. Sections marked **🟡 OPEN DECISION** are the calls we
need from you and your friend before building.

---

## 1. One-liner

An AI swing coach for junior tennis players: upload a short video of a stroke,
get an instant, kid-friendly breakdown of your form, a prescribed drill, and a
gamified progress system — with a parent view to follow along and encourage.

## 2. Problem

- Junior players (≈6–14) rarely get frequent, specific feedback on technique.
  Coaching is expensive and intermittent.
- Parents want to be involved but often can't evaluate technique themselves.
- Kids need motivation; raw feedback without a game loop doesn't stick.

## 3. Target users

| User | Needs | In prototype? |
|------|-------|---------------|
| **Junior player (6–14)** | Fun, simple, encouraging feedback; clear "what to do next"; rewards | Yes (primary UI) |
| **Parent** | Visibility into progress; a way to encourage; trust/safety | Partial (a local tab) |
| **Coach** (potential) | Assign drills, review multiple players, track a squad | No — possible future tier |

🟡 **OPEN DECISION:** Is the buyer the **parent** (consumer app) or a
**coach/academy** (B2B)? This changes auth, pricing, and onboarding more than any
other decision.

## 4. Core value loop (the thing that must be real)

```
Record swing → Upload → AI analysis → Scorecard + specific fix → Prescribed drill
     → Practice → Log it → XP/streak → Re-record → See improvement over time
```

Everything else (badges, ribbons, parent shoutouts) decorates this loop. **If the
analysis step isn't genuinely useful, nothing else matters.** Build and validate
this loop first.

## 5. Features

### 5.1 MVP (must-have to call it a real product)
- Account creation + login (parent-owned account, child profile under it)
- Create/edit a player profile (name, age, handedness, skill, goal)
- Upload a swing video (real storage)
- **Real AI analysis** of the swing → overall score + sub-metrics + 1–2 concrete,
  correct, kid-appropriate fixes
- One prescribed drill tied to the top fix
- Persistent history (scores over time, per stroke)
- Honest XP + streak system driven by real logged activity
- Drill library (single source of truth)
- Parent view: see the child's real progress; send encouragement
- Settings: profile, data deletion, sign out

### 5.2 Fast-follow (v1.1+)
- Trend charts ("your serve went 65 → 78 over a month")
- Push/email reminders for streaks
- Side-by-side video replay with the skeleton overlay derived from the *actual*
  video (the prototype's morph slider, made real)
- Multiple children per parent
- Coach tier: roster, assign drills, review queue

### 5.3 Explicitly out of scope for now
- Live/real-time coaching during play
- Social feed / leaderboards across families (privacy minefield for minors)
- Wearables / sensor integration
- Native mobile apps (decide later — see §6)

## 6. Platform 🟡 OPEN DECISION

Today it's a desktop-width web app (max-width container). But the use case —
filming a swing courtside — is **inherently mobile**. Options:
- **(Recommended) Mobile-first responsive web / PWA** — fastest path, installable,
  camera access via the browser. Keep one codebase.
- **React Native / Expo** — best camera + native feel, more work, app-store
  process.
- **Stay desktop web** — only if videos are recorded elsewhere and uploaded
  later. Weakest fit.

## 7. Open product decisions (need human answers) 🟡

1. **Buyer & model:** consumer (parent-paid) vs. B2B (coach/academy)?
2. **Monetization:** free, freemium (N free analyses/month), subscription,
   per-analysis credits? AI video analysis has real per-call cost — this must be
   priced in, not an afterthought.
3. **Analysis latency:** instant-ish (<30s, premium UX, higher cost) vs. async
   ("we'll notify you when it's ready," cheaper, batch-friendly)?
4. **Analysis engine:** Gemini video understanding (matches existing capability
   flag, simplest) vs. a dedicated pose-estimation pipeline (MediaPipe/pose model
   → metrics) vs. hybrid (pose for geometry + LLM for coaching language)? The
   hybrid is likely the best product but the most work.
5. **Platform:** see §6.
6. **Age range & gating:** youngest supported age decides the compliance regime.
7. **Video retention:** delete after analysis, or keep for progress replay? Keeping
   videos of minors raises the compliance bar.
8. **Coach tier:** in or out for v1?

## 8. Compliance (non-negotiable, because users are children) 🔴

If we target kids in the US, **COPPA** applies (verifiable parental consent,
data-minimization, deletion rights). EU adds **GDPR-K**. Uploading minors' videos
to a third-party AI service must be disclosed and consented. This isn't optional
polish — it gates public launch. Plan: parent-owned accounts, explicit consent at
onboarding, clear retention policy, one-click delete, a real privacy policy. Get a
human/legal review before launch.

## 9. Success metrics (proposed)

- **Activation:** % of new users who complete their first real analysis
- **Core-loop retention:** % who upload a 2nd swing within 7 days
- **Improvement signal:** measurable score gains over 30 days (proves the product
  works, not just that it's sticky)
- **Streak health:** median active streak length
- **Unit economics:** AI cost per active user vs. revenue per active user

## 10. Guiding principles

- **Honest by default.** No fake scores, no fake streaks. Trust with parents is
  the whole game.
- **Kid-readable.** Reading age ~8. The prototype's voice ("high-five your
  elbow!") is good — keep it.
- **Encouraging, not judgmental.** Always pair a critique with a win and a next
  step. The prototype already does this — preserve it.
- **Safety first.** It's children's data. When in doubt, collect less, keep less.
