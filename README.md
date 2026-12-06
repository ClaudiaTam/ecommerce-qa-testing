# E-commerce QA Testing — SauceDemo

A small QA portfolio showing test planning, manual test design, simulated UAT, defect reporting, and JavaScript browser automation against [SauceDemo](https://www.saucedemo.com/).

**Practice project, created with AI assistance.** This is not client work, a uTest engagement, or stakeholder-approved UAT. Requirements are inferred for this exercise. No real payment or customer data is used.

## Start here

| Artifact | What it demonstrates |
| --- | --- |
| [Test plan](docs/test-plan.md) | Scope, inferred requirements, risk priorities and exit criteria |
| [15 manual cases](manual/test-cases.csv) | Positive/negative tests and 3 clearly labeled simulated UAT scenarios |
| [Playwright tests](tests/shop.spec.js) | Checkout smoke test and locked-out login test |
| [Verified execution summary](results/execution-summary.md) | Actual automated results and remaining coverage |
| [Bug report template](docs/bug-report-template.md) | Reproduction, expected/actual behavior and impact |
| [Test summary template](docs/test-summary-template.md) | Coverage, evidence, defects and recommendation |

## Latest execution

On 6 December 2026 (Hong Kong time), **2 automated scenarios passed** in headless Chromium on Windows. All **15 manual cases remain Not Run**; automated overlap does not imply manual execution or UAT acceptance. No verified defect was found within the two automated scenarios. This is a limited smoke check, not release approval.

## Run locally

Prerequisite: Node.js 22 or newer supported LTS with npm, Git, and internet access.

```sh
git clone https://github.com/ClaudiaTam/ecommerce-qa-testing.git
cd ecommerce-qa-testing
npm ci
npx playwright install chromium
npm test
```

Optional: `npm run test:headed` shows the browser; `npm run report` opens the HTML report. On Linux, use `npx playwright install --with-deps chromium` if system dependencies are missing. See [Playwright installation](https://playwright.dev/docs/intro).

Tests run one at a time with no retries and a fresh browser context per scenario. Reports are written to `playwright-report/` and `test-results/`; failure screenshots and traces are retained locally. Generated reports are ignored by Git. The committed evidence is a sanitized snapshot of the recorded run.

## Test data and manual use

- Public demo accounts: `standard_user` and `locked_out_user`; public demo password: `secret_sauce`.
- Fictional checkout data: first name `Demo`, last name `Tester`, postal code `00000`.
- Start each manual case in a new private browser session. Log in only where its precondition says so; use the public password above.
- Record actual behavior, date/browser and evidence before changing a CSV status. Allowed statuses: Not Run, Pass, Fail, Blocked. A failed assertion needs investigation before calling it a product bug.
- UAT-01 through UAT-03 are role-play acceptance exercises. There is no real business stakeholder or sign-off.

## Limits and next steps

Only desktop Chromium and two scripted paths were executed. Manual tests, other browsers, mobile, accessibility, security, load testing, real payments and backend persistence are not verified. Next: execute the manual cases and review any mismatch against the inferred requirements before filing a report.
