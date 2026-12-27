# Bharosa Setu V1.4 · Presentation alignment

Hope-Insured · Faculty of Technology, University of Delhi · SBI Life IdeationX 3.0

The supplied two-slide release brief is the reference for wording, figures and feature order. No slide file was present for a pixel comparison. Routes below follow the existing [Pages base](https://shubhamfot.github.io/Bharosa-Setu/).

| Presentation element | What judges can inspect | Implementation |
| --- | --- | --- |
| Opening question and supporting line | Home hero, Family Safety Drill, student attribution, OTP warning | src/features/dashboard.tsx, src/main.tsx |
| Navy #15296C, cyan #00A9E0, magenta #C40558 | Responsive dashboard, original family illustration, theme toggle | src/style.css, public/family.png |
| Three Gen Z examples | #/profile switches between a first earner, student with zero salary and dependants, and freelancer | src/core/model.ts, src/features/settings.tsx, src/store.ts |
| Pause My Salary | #/runway shows ₹40,000 ÷ ₹20,000 × 30 = 60 days. Change fictional amounts and move through days to deplete savings | src/features/protection.tsx, src/core/model.ts |
| Never Told, No Number, Never Tried | Home opens #/invite, #/sample or #/claims. These are possible gaps without prevalence estimates | src/features/dashboard.tsx, src/features/drill.tsx |
| 01 TRY — Before buying | #/practice, voluntary family invitation, Hindi or English, policy 4172, service choice, claim rehearsal, outcomes and optional local quote | src/features/drill.tsx, src/features/family.tsx, src/features/pilot.tsx |
| 02 KEEP — After buying | #/hissa shows the fictional SBI Life card, XXXX 1234, fictional nominee, agreed family folder, three example claim fields, official assistance and print preview | src/features/hissa.tsx, src/style.css |
| Proposed official WhatsApp integration | Expand the preview or open #/whatsapp. Opt in, simulate delivery, accept or decline, retrieve the copy and revoke. No public token or network delivery | src/features/hissa.tsx, src/features/family.tsx, src/store.ts |
| 03 REVISIT — Each year | #/annual opens Still works? with seven checks, dates, outstanding tasks and repeat practice | src/features/drill.tsx |
| Optional local personalisation | #/assist, persona examples, translated hints after errors and review prompts. Day-30 hints disabled | src/core/model.ts, src/services/demo.ts, src/features/settings.tsx, src/features/drill.tsx |
| ACQUIRE · Do more ask for a quote? | #/pilot and #/discovery compare identical terms with an optional invitation. Unique seven-day requests over all assigned, completion, relative change, percentage points and costs | src/features/pilot.tsx, src/core/model.ts |
| PREPARE · Can they do it on day 30? | #/pilot shuffles 200 simulated pairs 100 per arm. #/assessment uses common reference 6831 and tracks retrieval, number, initiation, time, errors and help requests | src/features/pilot.tsx, src/features/drill.tsx |
| Expansion | Two outcome gates, cost parity, privacy and accessibility checks, six proposed channels | src/features/pilot.tsx |
| Guided presentation | 15 repeatable scenes. Exit restores the saved household. No research capture in the tour | src/tour.tsx, src/features/research.tsx |
| Offline and QR continuity | Hash routes, nested project base, single-file HTML, bundled Hindi font | vite.config.ts, scripts/standalone.mjs, src/main.tsx |

The public [SBI Life contact page](https://www.sbilife.co.in/en/contact-us) lists **1800 267 9090**, checked 27 December 2026. The sample claim prompts come from the brief and do not constitute a complete official checklist. The reference card cannot prove cover, amend nomination or establish eligibility. All trials, delivery states and costs are simulated. No institutional approval or measured effect is implied.
