# Verified execution summary

- Run started: 6 December 2026 at 19:40:57 GMT+8.
- Target: https://www.saucedemo.com/ (application build unknown).
- Executor: Codex-assisted local execution; this is not a claim of independent manual execution.
- Environment: Windows, Node v24.22.3, Playwright 1.65.2, headless Chromium 159.0.8154.6.
- Command: `node node_modules/@playwright/test/cli.js test` (same runner as `npm test`).
- Configuration: one worker, zero retries, isolated contexts, desktop Chromium only.
- Duration: 7.0 seconds for the recorded run.

| Suite | Planned | Pass | Fail | Blocked | Not Run |
| --- | --- | --- | --- | --- | --- |
| Manual QA | 12 | 0 | 0 | 0 | 12 |
| Simulated UAT | 3 | 0 | 0 | 0 | 3 |
| Automation | 2 | 2 | 0 | 0 | 0 |

## Observed results

- AUTO-01 passed: standard login, one Backpack added, cart name/price/quantity checked, fictional details accepted, subtotal and displayed-tax arithmetic checked, confirmation shown and badge cleared.
- AUTO-02 passed: locked-out error shown; login remains visible and inventory is not opened.
- No verified product defect was found within these two paths. This does not imply the app is defect-free.

[Recorded evidence](verified-run.json) contains actual reporter timestamps, outcomes, durations and SHA-256 hashes identifying the executed source/config/lockfile. Local machine paths are omitted. Four successful checkpoint screenshots from this run are committed in [docs/images](../docs/images/). Full HTML and JSON reports remain generated locally.

The preceding screenshot attempt had one failed checkout test and one passed locked-account test. A product-name assertion matched six inventory elements before the cart transition completed. Explicit destination-URL assertions were added before page-content checks; the run above is the successful rerun. See the [test debugging record](../docs/test-debugging.md). This is not a verified product defect.

## Manual execution: 11 December 2026

- Executor: Claudia, using Google Chrome on desktop. The screenshots show Incognito mode; browser version was not recorded.
- Target: SauceDemo, using public demo accounts. This run is separate from the Codex-assisted Playwright results above.

| Suite | Planned | Pass | Fail | Blocked | Not Run |
| --- | ---: | ---: | ---: | ---: | ---: |
| Manual QA | 12 | 3 | 0 | 0 | 9 |
| Simulated UAT | 3 | 1 | 0 | 0 | 2 |
| **Total manual** | **15** | **4** | **0** | **0** | **11** |

- **TC-01:** The Products page opened and the product list was visible. [Evidence](../docs/images/manual/TC-01-valid-login.png)
- **TC-04:** The locked-out error appeared; the login page stayed visible and the Products page did not open. [Evidence](../docs/images/manual/TC-04-locked-account.png)
- **TC-11:** Clicking Continue with the postal code blank kept Checkout: Your Information open and displayed “Error: Postal Code is required.” Checkout Overview did not open. [Evidence](../docs/images/manual/TC-11-postal-code-required.png)
- **UAT-01:** One Backpack, $29.99 subtotal, $2.40 displayed tax and $32.39 total. The thank-you message appeared and the cart badge cleared. [Review](../docs/images/manual/UAT-01-checkout-overview.png) · [Confirmation](../docs/images/manual/UAT-01-checkout-complete.png)

## Local Playwright execution: 11 December 2026

Claudia ran the two existing tests in separate headed Chromium runs. AUTO-01 (one-item checkout) passed in 11.1 seconds; AUTO-02 (locked-account login) passed in 4.6 seconds. These local results are separate from the 6 December Codex-assisted run and its committed evidence.

## Manual execution update: reported 14 December 2026 (Hong Kong time)

Claudia reported executing and passing all 11 remaining cases: TC-02, TC-03, TC-05 through TC-10, TC-12, UAT-02 and UAT-03. For TC-08, she confirmed that the cart showed no items and the cart badge disappeared. The other ten outcomes are recorded as reported passes; detailed observations and new screenshots were not supplied.

| Suite | Planned | Pass | Fail | Blocked | Not Run |
| --- | ---: | ---: | ---: | ---: | ---: |
| Manual QA | 12 | 12 | 0 | 0 | 0 |
| Simulated UAT | 3 | 3 | 0 | 0 | 0 |
| **Total manual** | **15** | **15** | **0** | **0** | **0** |

## Scope and limitations

All planned manual cases have a reported outcome. No stakeholder acceptance or UAT sign-off was obtained. The checks did not cover the applicable tax rate, real payment or shipping, other devices or browsers, accessibility, security, or backend persistence.
