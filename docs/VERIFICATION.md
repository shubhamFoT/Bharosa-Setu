# V1.4 verification · 27 December 2026

Tested a Linux working copy of the repository sources with Node 24, React Router installed and GITHUB_REPOSITORY set to shubhamFoT/Bharosa-Setu. The build includes the inline offline version.

| Command | Result |
| --- | --- |
| npm run lint | Passed |
| npm run typecheck | Passed |
| npm run test | 22 passed |
| npm run build | Passed with the single large bundle warning |
| npm run test:e2e | 22 Firefox checks passed |

The browser suite intercepts production assets under the existing project path and separately opens the standalone file. Tests include consent, refusal, simulated delivery with no network requests, print media, parent retrieval, hints, annual dates, mobile widths and tour navigation. Screen review identified a missing Hindi font and a cramped card label. Both were fixed before final capture. Browser timing and assumed experiment counts are illustrative only.

Historical evidence follows.

# V1.3 verification · 26 December 2026

Verified a copy of the updated sources using the cached dependency installation in Linux temporary storage. Node 24, npm 11, TypeScript strict mode. GITHUB_REPOSITORY was set to shubhamFoT/Bharosa-Setu for the nested build. This value exercises Vite path handling and does not establish remote access.

| Command | Observed |
| --- | --- |
| npm run lint | Exit 0 |
| npm run typecheck | Exit 0 |
| npm run test | 18 passed |
| npm run build | Exit 0. Single large chunk warning |
| npm run test:e2e | 18 passed in Firefox |

Browser tests use intercepted production files at /Bharosa-Setu/ and direct file navigation for the inline standalone. Browser error and console checks accompany the served flow. Layouts were inspected at 390, 768 and 1440 pixels. The Hindi feedback select was narrowed after overflow was detected. The presentation comparison is a Firefox composition of three actual viewport captures. Displayed completion time is automation time, never a human research result.

Checks cover legacy state migration, zero and negative financial cases, quote denominators, interval bounds, duplicate events, role opt-in and refusal, withdrawal, annual review, location confirmation, bilingual switching, settings persistence, reset, independent-test hint suppression, empty feedback and deletion. The earlier scoring assertions were replaced. The original tests remain in commit fd96d9c.

No public server, live insurer integration, actual study or GitHub deployment was exercised. Chromium was blocked by the environment during the earlier launch attempt. Firefox used a local Hindi font. The connected React Router path remains untested because the package was absent from the offline caches.
