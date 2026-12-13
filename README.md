# Can a shopper complete an order correctly?

**A visual QA case study using SauceDemo, a public practice shop.**

The task: check that a customer buys the right item at the right total—and that a locked account stays out.

| Automated checks | Manual execution | Business acceptance |
| :---: | :---: | :---: |
| **2 / 2 passed** locally on 11 December 2026 (separate Chromium runs) | **15 / 15 passed** (including 3 simulated UAT cases) | **3 / 3 simulated UAT scenarios passed**; no stakeholder sign-off |

## Manual testing: 11 December 2026

I manually tested valid login, locked-account login, a blank postal code, and one-item checkout in Chrome. All four passed. The checkout showed one Backpack and the correct displayed total ($29.99 + $2.40 = $32.39), then showed the order confirmation and cleared the cart badge.

| Case | Result | Screenshot evidence |
| --- | --- | --- |
| TC-01: Valid login | Pass | [Products page](docs/images/manual/TC-01-valid-login.png) |
| TC-04: Locked account | Pass | [Login rejection](docs/images/manual/TC-04-locked-account.png) |
| TC-11: Blank postal code | Pass | [Required-field message](docs/images/manual/TC-11-postal-code-required.png) |
| UAT-01: One-item checkout (simulated UAT) | Pass | [Checkout review](docs/images/manual/UAT-01-checkout-overview.png) · [Order confirmation](docs/images/manual/UAT-01-checkout-complete.png) |

I ran the remaining 11 manual cases and reported all as passed on 14 December 2026 (Hong Kong time). The table above shows the four earlier passes with screenshots; the later cases have no new screenshots. I also ran the existing AUTO-01 and AUTO-02 checks locally in Chromium on 11 December. Both passed in separate runs. The Playwright screenshots below are from the 6 December Codex-assisted run.

## 1. Follow the shopping journey

```mermaid
flowchart LR
    A[Log in] --> B[Add Backpack]
    B --> C[Check cart]
    C --> D[Enter demo details]
    D --> E[Check totals]
    E --> F[Confirm order]
    A --> G[Locked account]
    G --> H[Check access denied]
    style C fill:#dcfce7,stroke:#15803d,color:#14532d
    style E fill:#dcfce7,stroke:#15803d,color:#14532d
    style F fill:#dcfce7,stroke:#15803d,color:#14532d
    style H fill:#dcfce7,stroke:#15803d,color:#14532d
```

Green boxes are checkpoints with real screenshots below. These are automated browser observations, not manual UAT sign-off.

## 2. See what was checked

### A. Does the cart contain what the shopper selected?

**Risk:** the wrong product or price reaches checkout.<br>
**Assertion:** Backpack, quantity 1, and the same price shown in the product list.

<img src="docs/images/01-cart.png" alt="Actual passing run: cart shows one Sauce Labs Backpack at $29.99" width="760">

### B. Is the checkout total consistent?

**Risk:** the shopper sees an incorrect charge.<br>
**Assertion:** subtotal equals the item price; total equals subtotal plus displayed tax.

In this run: **$29.99 + $2.40 = $32.39**. The test checks the displayed arithmetic, not tax law or payment processing.

<img src="docs/images/02-totals.png" alt="Actual passing run: review shows subtotal $29.99, tax $2.40 and total $32.39" width="760">

### C. Does the shopper receive confirmation?

**Assertion:** the completion page shows the thank-you message and the cart badge clears. This is a demo order, with no real payment.

<img src="docs/images/03-confirmation.png" alt="Actual passing run: checkout completion and thank-you message" width="760">

### D. Can a locked account enter the shop?

**Negative test:** use the public locked-out account.<br>
**Assertion:** the locked-out error appears, the login button remains visible, and inventory does not open.

<img src="docs/images/04-locked-account.png" alt="Actual passing run: locked-out error on the login page" width="760">

Screenshots come from the recorded Codex-assisted Playwright run on **6 December 2026**, desktop Chromium. [Execution details and limitations](results/execution-summary.md) · [Machine-readable evidence](results/verified-run.json)

## 3. Connect the work to QA skills

| Skill practiced | Concrete example | Inspect the work |
| --- | --- | --- |
| Risk-based planning | Prioritize blocked checkout and incorrect totals | [Concise test plan](docs/test-plan.md) |
| Positive and negative test design | Valid login vs. incorrect password vs. locked account | [15 test cases](manual/test-cases.csv) |
| Acceptance criteria | A shopper removes an unwanted item before paying | Simulated UAT-03 in the CSV; **Pass** (self-reported) |
| Browser automation | Click, fill, navigate and assert visible outcomes | [Two JavaScript scenarios](tests/shop.spec.js) |
| Failure investigation | Six product matches revealed a page-transition timing issue | [Actual debugging example](docs/test-debugging.md) |
| Evidence and reporting | Keep manual and automated results separate | [Execution summary](results/execution-summary.md) |

### One example of turning a user goal into a test

> **Goal:** “I changed my mind. I only want the Bike Light.”<br>
> **Steps:** add Backpack + Bike Light → remove Backpack → review checkout.<br>
> **Acceptance criteria:** only Bike Light remains; quantity is 1; subtotal matches its price; total includes displayed tax.<br>
> **Status:** simulated UAT, **Pass** (self-reported).

## 4. What happened when a test failed?

```mermaid
flowchart LR
    A[Checkout test failed] --> B[Error: 6 product matches]
    B --> C[Assertion saw inventory page]
    C --> D[Wait for correct page URL]
    D --> E[Rerun: both tests passed]
```

The screenshot attempt initially produced **1 failed / 1 passed**. The script was corrected to wait for the cart and checkout-review URLs before asserting their contents. This is documented as a test synchronization issue, **not a verified product bug**. [Read the investigation](docs/test-debugging.md).

## Scope and authorship

This is an **AI-assisted learning project**, not client work or a uTest engagement. The artifacts show techniques practiced; they do not establish independent proficiency. Requirements are inferred and UAT scenarios are role-play exercises. All 15 planned manual cases passed as reported, including three simulated UAT scenarios. No verified product defect was found in the two automated paths; other paths may contain defects.

Manual checks used desktop Chrome; the 6 December automated run used headless desktop Chromium, and the 11 December runs used headed desktop Chromium. Accessibility, mobile, other browsers, security, load, backend persistence and real payments were not tested. [Bug report template](docs/bug-report-template.md) · [Test summary template](docs/test-summary-template.md)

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


Successful runs also save four screenshots under `test-results/`. Committed screenshots are a dated evidence snapshot, not a live status dashboard.

Public demo credentials: `standard_user` or `locked_out_user`, password `secret_sauce`. Checkout uses fictional `Demo Tester / 00000`. For manual cases, start a fresh private session and record evidence before changing any status.
