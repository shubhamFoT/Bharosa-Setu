# Technical architecture

The browser is the entire runtime. React renders a single role-specific screen selected by hash pathname. The static entry point resolves under a Pages project folder without rewrite rules. React Router is an optional install for the offline workspace. The Vite alias points to the two-function local adapter only when the package is absent. The adapter subscribes to hash changes. Connected CI selects React Router. The offline HTML packaging script inlines the current single JS entry, CSS, fonts and illustration. Revisit it before introducing lazy chunks.

| Location | Responsibility |
| --- | --- |
| src/core/model.ts | Seed profiles, fictional terms, financial estimates, financial functions, scoped permissions and local assistant rules |
| src/services/demo.ts | Replaceable state storage, invitation token and assistant interfaces |
| src/store.ts | Zustand persistence under bharosa-v1, event snapshots, idempotent drill transitions and practice state |
| src/features | Dashboard, protection, family, consent, settings and pilot screens |
| src/main.tsx, src/ui.tsx, src/style.css | Application shell, accessible inputs, English and Hindi message pairs, theme and responsive navigation |
| src/tour.tsx | Deterministic state reconstruction for each guided checkpoint and restoration on exit |
| tests | Vitest and Playwright specifications |
| public | Original skyline and generated family illustration |

A profile owns assumptions, activity history, service choices, current invitation and rehearsal state. The demo roles share this device. The role selector is for judging and provides no authentication boundary. The recipient view reads explicit scopes only after acceptance, checks wall-clock expiry and can withdraw. A new invitation supersedes the old grant. The practice case has its own reference. Export downloads the selected fictional household only. Reset restores the original fictional profiles. Anonymous feedback is separately managed.

To integrate later, replace local storage with an authenticated service and implement separate server-side role projections. Use verified recipient authentication and server-side token expiry, revocation, audit and idempotent event commands. Isolate lead consent, the policy ledger, posted payment confirmation, scheduling, support case creation and approved document links. Recompute permissions server-side on every request. The Assistant interface accepts educational state only. Any future language model needs approved content retrieval, redaction, testing and a safe fallback to the local rules.

## V1.3 state

Zustand migrates bharosa-v1 to version 13. It copies compatible household fields and prior activity text, drops numeric awards and starts new task measurement without inferring ability from earlier answers. When an old tour backup exists, migration prefers it. Anonymous responses live in anonymous13, outside profiles and exports. Consent permits local storage and CSV. Comments use controlled phrases to avoid personal data. The scenario simulator does not write research observations.

## V1.4 card and production requirements

Storage version 14 retains compatible V1.3 progress and resets the obsolete seventh review response. The editable card draft is separate from the immutable selection made at sharing. One seven-day local grant replaces prior invitations. The parent can decline, stop, or disable reminder consent. A printed copy cannot be recalled. The WhatsApp preview has no delivery API, QR, recipient identifier or public policy link.

Production would require insurer authorisation, authenticated owner and recipient accounts, verified role and policy binding, server-enforced field scopes, encrypted storage and transport, audit logs with retention limits, deletion and withdrawal handling, and independent accessibility and privacy review. Verify the issuer record on every authorised retrieval. Use approved messaging templates, a verified business account, explicit channel and reminder consents, verified delivery callbacks, duplicate suppression and opt-out enforcement. Keep notifications generic. Require sign-in for card retrieval and recheck expiry and revocation before every read or reminder. Formal nomination and claims remain insurer processes.

## V1.4.1 fictional names

Customer and parent lists use first names. The family greeting uses Papa or Maa. Storage version 15 updates only exact legacy parent actors in drill and tour state. Profile selection uses an index. No user name, free text or anonymous response is rewritten.
