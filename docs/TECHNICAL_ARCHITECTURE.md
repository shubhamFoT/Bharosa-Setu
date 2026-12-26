# Technical architecture

The browser is the entire runtime. React renders a single role-specific screen selected by hash pathname. The static entry point resolves under a Pages project folder without rewrite rules. React Router is an optional install for the offline workspace. The Vite alias points to the two-function local adapter only when the package is absent. The adapter subscribes to hash changes. Connected CI selects React Router. The offline HTML packaging script inlines the current single JS entry, CSS, fonts and illustration. Revisit it before introducing lazy chunks.

| Location | Responsibility |
| --- | --- |
| src/core/model.ts | Seed profiles, fictional terms, learning checks, financial functions, scoped permissions and local assistant rules |
| src/services/demo.ts | Replaceable state storage, invitation token and assistant interfaces |
| src/store.ts | Zustand persistence under bharosa-v1, event snapshots, idempotent awards and practice state |
| src/features | Dashboard, protection, family, consent, settings and pilot screens |
| src/main.tsx, src/ui.tsx, src/style.css | Application shell, accessible inputs, English and Hindi message pairs, theme and responsive navigation |
| src/tour.tsx | Deterministic state reconstruction for each guided checkpoint and restoration on exit |
| tests | Vitest and Playwright specifications |
| public | Original skyline and generated family illustration |

A profile owns assumptions, activity history, service choices, current invitation and rehearsal state. The demo roles share this device. The role selector is for judging and provides no authentication boundary. The recipient view reads explicit scopes only after acceptance, checks wall-clock expiry and can withdraw. A new invitation supersedes the old grant. The practice case has its own reference. Export downloads the selected fictional household only. Reset overwrites all persisted demo state with the original profiles and empty actual results.

To integrate later, replace local storage with an authenticated service and implement separate server-side role projections. Use verified recipient authentication and server-side token expiry, revocation, audit and idempotent event commands. Isolate lead consent, the policy ledger, posted payment confirmation, scheduling, support case creation and approved document links. Recompute permissions server-side on every request. The Assistant interface accepts educational state only. Any future language model needs approved content retrieval, redaction, testing and a safe fallback to the local rules.
