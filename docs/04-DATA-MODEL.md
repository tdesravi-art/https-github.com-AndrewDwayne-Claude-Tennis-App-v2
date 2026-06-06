# 04 — Data Model

Derived from the prototype's [`types.ts`](../src/types.ts) + the
gamification/parent behaviors in the components, then made real (accounts,
history, honest streaks). Postgres-flavored; adapt to your chosen backend.

---

## 1. Entities & relationships

```
account (parent)
  └─< player (child profile)          1 parent → many children
        ├─< analysis                   each upload+result
        │     └─ review (1:1, embedded or joined)
        ├─< practice_log               every XP-earning action
        ├─< drill_completion           which drills done, when
        ├─< parent_message (shoutout)
        └─< parent_award (ribbon)
drill (global content, not per-user)
consent (per account, compliance)
```

## 2. Tables (proposed)

### account
The parent / owner. Auth identity.
| column | type | notes |
|--------|------|-------|
| id | uuid pk | |
| email | text unique | |
| created_at | timestamptz | |
| plan | text | free / premium … (🟡 PRD §7.2) |
| … auth fields | | likely managed by BaaS auth |

### player
A child profile under an account. Replaces the hardcoded `MOCK_PLAYER`.
| column | type | notes |
|--------|------|-------|
| id | uuid pk | |
| account_id | uuid fk → account | owner |
| name | text | |
| age | int | drives compliance/age-group |
| handedness | text | 'right' / 'left' |
| skill | text | Beginner/Intermediate/… |
| goal | text | free text |
| level | text | derived from XP (or store) |
| xp | int | **server-owned**, default 0 |
| streak_days | int | **server-owned**, default 0 |
| last_practice_date | date | for honest streak math |
| created_at | timestamptz | |

### analysis
One swing upload + its AI result. Replaces `MOCK_REVIEWS`.
| column | type | notes |
|--------|------|-------|
| id | uuid pk | |
| player_id | uuid fk → player | |
| stroke | text | 'forehand'/'backhand'/'serve' |
| video_ref | text | storage key (private) |
| status | text | 'pending'/'complete'/'failed' |
| engine | text | which analyzer ran (gemini/pose/hybrid) |
| overall | int | 0–100, null until complete |
| breakdown | jsonb | `[{label, score}]` |
| good | text | what looked great |
| improve | text | what to improve |
| focus | text | the one fix |
| drill_id | text fk → drill | prescribed drill |
| keypoints | jsonb null | per-frame joints (if pose engine) → real overlay |
| cost_cents | int null | for unit economics |
| created_at | timestamptz | |
| completed_at | timestamptz null | |

> `breakdown`, `good`, `improve`, `focus`, `drill_id` map 1:1 to the existing
> `Review` type — the front-end barely changes, it just reads real rows.

### drill
Global content. **Single source of truth** replacing the 3 scattered lists
(`MOCK_DRILLS`, `OFFLINE_DRILLS`, `KIDS_DRILLS_LIBRARY`).
| column | type | notes |
|--------|------|-------|
| id | text pk | e.g. 'early-prep' |
| name | text | |
| category | text | groundstrokes/serves/footwork/coordination |
| focus | text | "Forehand · Preparation" |
| why | text | kid-friendly rationale |
| steps | jsonb | ordered string[] |
| tips | text | |
| difficulty | text | Beginner/Intermediate/Champion |
| age_group | text | |
| duration | text | "5 minutes" |
| xp_reward | int | |
| linked_stroke | text null | for prescribed-drill matching |

### practice_log
Every XP-earning event. Makes XP/streak **auditable and honest**.
| column | type | notes |
|--------|------|-------|
| id | uuid pk | |
| player_id | uuid fk → player | |
| source | text | 'analysis' / 'library_drill' / 'offline_drill' |
| drill_id | text fk → drill null | if applicable |
| xp_awarded | int | |
| created_at | timestamptz | streak math uses the date |

> Streaks/XP are **computed from these rows server-side**, fixing the prototype's
> "increment on every tap" fakeness. One log per day counts toward the streak;
> consecutive calendar days extend it; a gap resets it.

### drill_completion (optional if practice_log suffices)
| column | type | notes |
|--------|------|-------|
| player_id | uuid fk | |
| drill_id | text fk | |
| completed_on | date | enables a real "completed today" with reset |
| (player_id, drill_id, completed_on) unique | | |

### parent_message  (shoutout)
| column | type | notes |
|--------|------|-------|
| id | uuid pk | |
| player_id | uuid fk | |
| author_account_id | uuid fk → account | |
| text | text | |
| created_at | timestamptz | |

### parent_award  (ribbon)
| column | type | notes |
|--------|------|-------|
| id | uuid pk | |
| player_id | uuid fk | |
| type | text | spirit/clay/service |
| title | text | derived from type |
| text | text | citation |
| active | bool | currently displayed |
| created_at | timestamptz | |

### consent  (compliance)
| column | type | notes |
|--------|------|-------|
| id | uuid pk | |
| account_id | uuid fk | |
| type | text | 'parental_consent' / 'video_processing' |
| granted_at | timestamptz | |
| method | text | how consent was verified (COPPA) |
| ip / ua | text | evidence |

## 3. Derived / computed (don't store raw, compute)
- **Level** from XP (thresholds; prototype used 300 XP → "Court Master").
- **Streak** from `practice_log` dates.
- **Badges** from rules over analyses/streaks (e.g. "70+ score", "80+ serve",
  "3 consecutive drills").
- **Trends** by aggregating `analysis.overall` per stroke over time.

## 4. localStorage → DB migration map
The prototype persists these locally; each maps to a real table:
| localStorage key | becomes |
|------------------|---------|
| `junior_tennis_streak_days` | `player.streak_days` (computed from `practice_log`) |
| `junior_tennis_last_practice_date` | `player.last_practice_date` |
| `junior_tennis_completed_drills` | `drill_completion` rows |
| `junior_tennis_parent_ribbon` | `parent_award` row(s) |

## 5. Notes
- All child-scoped tables enforce row-level security via `account_id` ownership.
- `analysis.video_ref` points to private storage; never expose raw URLs.
- Keep `breakdown`/`steps`/`keypoints` as `jsonb` to stay flexible while the AI
  output shape is still settling, then tighten once stable.
