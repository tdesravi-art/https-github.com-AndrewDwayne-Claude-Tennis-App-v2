# Junior Tennis Coach — Documentation

This folder is the shared source of truth for the app as we take it from
AI-Studio prototype → usable → shippable.

| # | Doc | What it answers |
|---|-----|-----------------|
| 00 | [Codebase Review](00-CODEBASE-REVIEW.md) | What exists today, what's real vs. faked, what's good, what's risky. Honest assessment. |
| 01 | [Product Requirements (PRD)](01-PRD.md) | What this product *is*, who it's for, the MVP scope, and the open product decisions. |
| 02 | [Frontend Architecture](02-FRONTEND-ARCHITECTURE.md) | Current front-end structure, the design system, and the target architecture. |
| 03 | [Backend Design](03-BACKEND-DESIGN.md) | The backend we don't have yet — AI analysis, auth, storage, APIs. |
| 04 | [Data Model](04-DATA-MODEL.md) | Entities, relationships, and a proposed database schema. |
| 05 | [Roadmap to Shippable](05-ROADMAP.md) | Phased plan: mock → real MVP → launch. Milestones and definition of done. |

## TL;DR for a first read
The app is a **beautifully designed front-end shell with zero real backend**.
Every "AI analysis" is hardcoded mock data on a timer. To make it shippable we
need to (1) decide the product/business shape, (2) build a real backend with
genuine Gemini video analysis, auth, and persistence, and (3) close a list of
correctness/UX gaps. Details in the docs above.

## How we'll use these docs
- These are **living documents.** When your friend (the original author) sends
  instructions or his vision, we fold them in here rather than letting them live
  in chat.
- Anything marked **🟡 OPEN DECISION** needs a human call before we build it.
- Anything marked **🔴 BLOCKER** must be resolved before we can ship.
