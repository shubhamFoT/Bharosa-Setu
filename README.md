# Bharosa Setu

**From the first salary to a financially prepared family.**

Team Hope-Insured · Faculty of Technology, University of Delhi · SBI Life IdeationX 3.0

How can a first earner start protection, keep up with premiums and prepare their family to claim? This independent concept explores a possible SBI Life Smart Care integration. Open **Start Guided Demo** to follow Aarav from an employer invitation through a delayed salary to his father's first Hindi practice session.

![Desktop dashboard](docs/screenshots/dashboard-1440.png)

[Mobile](docs/screenshots/dashboard-390.png) · [Tablet](docs/screenshots/dashboard-768.png) · [Hindi mobile](docs/screenshots/mobile-hi.png) · [Parent experience](docs/screenshots/papa.png)

| Customer action | Working demonstration |
| --- | --- |
| Explore cover | Change income, expenses and savings. Compare three illustrations and separately consent to a callback or mock onboarding. |
| Keep cover on track | Jump to an existing policy, compare payday with the due date, opt into a reminder, request help or simulate an on-time payment. |
| Prepare my family | Choose what to share, switch roles, accept in Hindi and practise finding Claims and identifying a death certificate. |
| Pilot Analytics | Adjust acquisition, payment and day-30 scenarios. Test costs and negative outcomes separately. |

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
