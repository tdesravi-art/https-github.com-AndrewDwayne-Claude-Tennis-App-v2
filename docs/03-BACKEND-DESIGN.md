# 03 — Backend Design

> **Current state: there is no backend.** This document specifies the one we need
> to build. Choices marked 🟡 depend on PRD §7 decisions.

---

## 1. Responsibilities the backend must own

1. **Auth & accounts** — parent accounts, child profiles, sessions.
2. **Video intake** — accept uploads, store them, enforce size/type/retention.
3. **AI analysis** — turn a swing video into a structured `Review` (scores,
   metrics, feedback, prescribed drill). This is the heart of the product.
4. **Persistence** — profiles, analyses/history, XP, streaks, drill completions,
   parent messages.
5. **Gamification logic** — compute XP and streaks **honestly** server-side (not
   in the client).
6. **Content** — serve the single canonical drill library.
7. **Compliance** — consent records, data export, hard delete.
8. **Notifications** 🟡 — streak reminders, "analysis ready."

## 2. Recommended shape (🟡 to confirm)

Two viable directions; both fit the existing front-end:

**Option A — BaaS-first (fastest):** **Supabase** (Postgres + Auth + Storage +
Edge Functions) or Firebase. Get auth, DB, file storage, and row-level security
out of the box; write the AI step as an edge/cloud function.
*Best if we want to move fast with a small team.*

**Option B — Custom API:** a Node/TypeScript service (Hono/Fastify/Express) on
Cloud Run or similar + Postgres + object storage (S3/GCS/R2). More control, more
ops.
*Best if requirements outgrow a BaaS or we need bespoke pipeline control.*

> Recommendation: **start with Option A (Supabase)** to validate the core loop
> cheaply, with the AI pipeline isolated behind a single function so we can swap
> it later. The app already declares a Gemini capability, so Gemini is the natural
> first analysis engine.

## 3. The AI analysis pipeline (the crux)

This is where the real product lives. Three implementation strategies (PRD §7.4):

1. **LLM-video (simplest):** send the video (or sampled frames) to **Gemini**'s
   video understanding with a structured prompt → JSON `Review`. Fastest to
   build; quality depends on prompt + model; less deterministic geometry.
2. **Pose-estimation (most rigorous):** run a pose model (e.g. MediaPipe / a
   pose-estimation service) to extract joint keypoints per frame → compute real
   biomechanical metrics (elbow angle, shoulder rotation, contact point) →
   thresholds/heuristics produce scores. Deterministic, explainable, powers a
   *real* skeleton overlay (the prototype's morph slider becomes truthful).
3. **Hybrid (best product):** pose model for geometry/metrics + LLM to translate
   metrics into warm, kid-friendly coaching language and drill selection. More
   work, best result.

### Async job model (recommended regardless of engine)
Video analysis is slow and costly; don't block a request on it.
```
POST /analyses (video ref, stroke)
   → create analysis row {status: 'pending'}
   → enqueue job
   → return analysisId immediately
Worker:
   → fetch video, run engine, validate output against the Review schema
   → write {status: 'complete', result} OR {status: 'failed', error}
Client:
   → poll GET /analyses/:id  (or subscribe) until complete/failed
```

### Output contract
The engine must return a structured object matching the existing
[`Review`](../src/types.ts) type (extend as needed): `overall`, `breakdown[]`
(label+score), `good`, `improve`, `focus`, `drillId`, plus (for the real overlay)
optional per-frame keypoints. **Validate** the engine output against a schema
before persisting — never trust raw model output into the DB or UI.

### Cost & safety controls
- Cap video length/size at intake (prototype already hints: ≤80MB).
- Rate-limit analyses per account; enforce plan quotas (PRD §7.2).
- Track per-analysis cost for unit economics.
- Moderate/validate uploads (it's children — content safety + abuse prevention).

## 4. API surface (proposed v1)

> REST shown for clarity; equivalent Supabase RPC/SDK calls are fine.

**Auth**
- `POST /auth/signup`, `POST /auth/login`, `POST /auth/logout` (or BaaS SDK)

**Players (children under a parent account)**
- `GET /players` · `POST /players` · `GET /players/:id` · `PATCH /players/:id`
- `DELETE /players/:id` (cascades — compliance)

**Analyses**
- `POST /uploads` → signed URL / upload target
- `POST /analyses` `{playerId, stroke, videoRef}` → `{analysisId, status}`
- `GET /analyses/:id` → status + result when ready
- `GET /players/:id/analyses` → history (for trends)

**Gamification**
- `POST /practice-logs` `{playerId, drillId, source}` → server computes XP+streak
- `GET /players/:id/progress` → XP, level, streak, badges, completions

**Drills (content)**
- `GET /drills` · `GET /drills/:id` (single source of truth)

**Parent interactions**
- `POST /players/:id/messages` (shoutout) · `GET /players/:id/messages`
- `POST /players/:id/awards` (ribbon) · `GET /players/:id/awards`

**Account / compliance**
- `GET /me`, `PATCH /me`
- `POST /me/consent` (record verifiable parental consent)
- `GET /me/export` (data export) · `DELETE /me` (hard delete)

## 5. Storage

- **Videos:** object storage (Supabase Storage / S3 / GCS / R2), private buckets,
  signed URLs, **lifecycle/retention policy** (🟡 delete-after-analysis vs.
  keep-for-replay — PRD §7.7). Children's video = highest-sensitivity data.
- **Structured data:** Postgres (see [04-DATA-MODEL.md](04-DATA-MODEL.md)).
- **Derived artifacts:** keypoint JSON / thumbnails if we do pose estimation.

## 6. Security & privacy (it's kids' data) 🔴

- Row-level security so a parent can only ever see their own children.
- Encryption at rest + in transit (default on most BaaS).
- Verifiable parental consent recorded before first upload (COPPA).
- Hard-delete path that removes videos + rows + derived artifacts.
- Audit log for access to minors' media.
- Secrets management for the AI API key (never in the client — the prototype's
  `.env` Gemini key must live server-side only).
- PII minimization: collect only what the product needs.

## 7. Observability

- Structured logs + error tracking (Sentry or equiv).
- Metrics: analysis latency, success/fail rate, cost/analysis, queue depth.
- Alerting on failed-analysis spikes and cost overruns.

## 8. Build order (backend)

1. Auth + DB + a real `player` and `me`.
2. Upload → storage with signed URLs.
3. **One** real analysis path on **one** stroke (Gemini, async job, schema-
   validated). Prove the loop.
4. History + honest gamification (server-computed XP/streak).
5. Parent interactions + drills content API.
6. Compliance endpoints (consent, export, delete).
7. Notifications, observability, hardening.
