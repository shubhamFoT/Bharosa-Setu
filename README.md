# Bharosa Setu 1.3 · Family Safety Drill

**Papa is the nominee. Could he find the policy and start a claim on his own?**

Team Hope-Insured · Faculty of Technology, University of Delhi · SBI Life IdeationX 3.0

An independent Smart Care concept for first earners and parents. A voluntary drill helps families practise together while everyone is available. No insurance purchase, quote or document upload is required.

![Family Safety Drill](docs/screenshots/01_homepage.png)

[Mobile comparison for slides](docs/screenshots/11_comparison.png) · [90-second walkthrough](docs/DEMO_SCRIPT.md) · [Recovery](docs/WSL_RECOVERY.md) · [Verification](docs/VERIFICATION.md)

1. Choose the exploration path. Invite Papa, change roles and let him accept, defer or decline. Practise with a sample file, identify and enter its reference and start a simulated claim.
2. With existing cover, choose a storage location and have the nominee confirm independent retrieval. Keep logins private.
3. Use Annual Family Check to revisit changes and practise again. The dashboard reports tasks and assistance without points.

The insurance tools retain the calculator, employer invitation, protection comparison, Pehla Kavach, premium management and Family Passport. Pilot Analytics includes two separate simulated experiments and anonymous local feedback.

## Run locally

Use Node 24 and npm 11. Use npm install for this offline-generated lockfile. The local cache lacks React Router and some optional native packages for other operating systems, so npm ci can reject the lockfile. Regenerate and validate it on a connected development machine before enforcing frozen installs. No credentials or paid services are required. With dependencies already installed, run only the last command.

~~~sh
npm install
npm run dev -- --host 127.0.0.1
~~~

Open [the local dashboard](http://127.0.0.1:5173/#/). A static alternative is to run npm run build and open **dist/Bharosa-Setu.html** directly. File storage depends on the browser and is separate from localhost storage. Use a system font with Devanagari support.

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

Verification runs for changes. Deployment requires an explicitly authorised manual workflow dispatch, an approved destination and Pages configured for GitHub Actions. Review visibility first. A private repository can still produce a publicly accessible site. No deployment is needed for judging.

## Product and engineering notes

- [Product specification](docs/PRODUCT_SPECIFICATION.md) and [90-second demo](docs/DEMO_SCRIPT.md)
- [Architecture](docs/TECHNICAL_ARCHITECTURE.md) and [known limitations](docs/KNOWN_LIMITATIONS.md)
- [Learning checks](docs/READINESS_SCORE.md) and [data provenance](docs/DATA_PROVENANCE.md)
- [Pilot design](docs/PILOT_PLAN.md) and [business assumptions](docs/BUSINESS_MODEL.md)
- [Regulatory considerations](docs/REGULATORY_CONSIDERATIONS.md)

Independent competition prototype by Team Hope-Insured. All policies, personal information and transactions are simulated.
