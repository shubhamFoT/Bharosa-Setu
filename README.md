# Bharosa Setu 1.4.1 · Family Safety Drill

**You've insured your family. But have you prepared them?**

The first time a family learns how to claim shouldn't be the day they need to.

[Open Bharosa Setu](https://shubhamfot.github.io/Bharosa-Setu/) · [Presentation map](PRESENTATION_ALIGNMENT.md) · [V1.4 changes](V1.4_CHANGELOG.md)

**The Family Safety Drill never asks for OTPs or bank details.**

Team Hope-Insured · Faculty of Technology, University of Delhi · SBI Life IdeationX 3.0

An independent Smart Care concept for first earners and parents. A voluntary drill helps families practise together while everyone is available. No insurance purchase, quote or document upload is required.

![Family Safety Drill](docs/screenshots/01_homepage.png)

[Mobile comparison for slides](docs/screenshots/11_comparison.png) · [90-second walkthrough](docs/DEMO_SCRIPT.md) · [Recovery](docs/WSL_RECOVERY.md) · [Verification](docs/VERIFICATION.md)

1. **TRY — Before buying**. Pause My Salary illustrates ₹40,000 ÷ ₹20,000 over two 30-day months. Try the student, salaried or freelance example. Skip straight to a fictional drill, invite a parent and let them accept, pause or decline. No income disclosure is required.
2. **KEEP — After buying**. Preview or print a bilingual HISSA CARD, choose fields and simulate proposed official WhatsApp delivery with separate sender and recipient consent. Revoke on this device.
3. **REVISIT — Each year**. Open Still works? to check the family’s access, review changed circumstances and repeat the drill.

The insurance tools retain the calculator, employer invitation, protection comparison, Pehla Kavach, premium management and Family Passport. Pilot Analytics includes two separate simulated experiments and anonymous local feedback.

## Run locally

Use Node 24 and npm 11. Use npm install for this offline-generated lockfile. The local cache lacks React Router and some optional native packages for other operating systems, so npm ci can reject the lockfile. Regenerate and validate it on a connected development machine before enforcing frozen installs. No credentials or paid services are required. With dependencies already installed, run only the last command.

~~~sh
npm install
npm run dev -- --host 127.0.0.1
~~~

Open [the local dashboard](http://127.0.0.1:5173/#/). A static alternative is to run npm run build and open **dist/Bharosa-Setu.html** directly. File storage depends on the browser and is separate from localhost storage. The build includes Noto Sans Devanagari.

## Verification

~~~sh
npx playwright install --with-deps firefox
npm run lint
npm run typecheck
npm run test
npm run build
npm run test:e2e
~~~

Vitest covers calculations and state transitions. React Testing Library exercises consent. Playwright loads production files under a nested test URL via request interception, checks errors and saves screenshots. Build before running the browser suite.

## Architecture and deployment

React 19 and strict TypeScript use Zustand persistence, Tailwind, Lucide, Recharts and Framer Motion. The application uses React Router's HashRouter when installed. An offline hash adapter supports environments missing the package. Connected CI requires React Router after installation. Vite uses the GitHub repository name in Actions and relative asset paths locally.

Verification runs for changes. Deployment requires an explicitly authorised manual workflow dispatch, an approved destination and Pages configured for GitHub Actions. Review visibility first. A private repository can still produce a publicly accessible site. Keep the private source and the public project path unchanged. Use dist/Bharosa-Setu.html as the offline fallback.

## Product and engineering notes

- [Product specification](docs/PRODUCT_SPECIFICATION.md) and [90-second demo](docs/DEMO_SCRIPT.md)
- [Architecture](docs/TECHNICAL_ARCHITECTURE.md) and [known limitations](docs/KNOWN_LIMITATIONS.md)
- [Learning checks](docs/READINESS_SCORE.md) and [data provenance](docs/DATA_PROVENANCE.md)
- [Pilot design](docs/PILOT_PLAN.md) and [business assumptions](docs/BUSINESS_MODEL.md)
- [Regulatory considerations](docs/REGULATORY_CONSIDERATIONS.md)

Independent competition prototype by Team Hope-Insured. All policies, personal information and transactions are simulated.
