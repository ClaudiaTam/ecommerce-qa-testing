# Concise test plan

## Objective and scope

Evaluate whether a shopper can log in, select products, review a cart and complete a demo checkout. Target: https://www.saucedemo.com/. This independent learning exercise uses public demo accounts only. No real orders, payments or personal data.

Included: login validation, product sorting/details, cart changes, required checkout fields, totals and order confirmation. Excluded: API/backend validation, security testing, performance/load, accessibility audit, real payment/shipping and full browser/device coverage.

## Inferred requirements and traceability

These are proposed expectations for this portfolio, not approved SauceDemo business requirements. Resolve unclear expectations before classifying a mismatch as a defect.

| ID | Inferred requirement | Manual cases | Automation |
| --- | --- | --- | --- |
| R1 | Valid credentials open inventory; invalid or locked accounts show an error | TC-01–04 | AUTO-01, AUTO-02 |
| R2 | Shoppers can sort products by ascending price and view matching product details | TC-05–06, UAT-02 | — |
| R3 | Cart reflects added/removed products, quantities and displayed prices | TC-07–08, UAT-01–03 | AUTO-01 (one item) |
| R4 | First name, last name and postal code are required before checkout review | TC-09–11 | AUTO-01 (valid input only) |
| R5 | Review subtotal equals item sum; total equals subtotal plus displayed tax; finishing shows confirmation | TC-12, UAT-01, UAT-03 | AUTO-01 (one item) |

Tax rate, postal-code format, payment authorization and server-side persistence are unknown. Check displayed arithmetic only; do not assume a tax jurisdiction or claim real order fulfillment.

## Risks and priorities

| Risk | Priority | Response |
| --- | --- | --- |
| Shopper cannot log in or complete checkout | High | Run AUTO-01 and TC-01 first |
| Locked account enters inventory | High | AUTO-02 and TC-04 |
| Wrong cart item or total | High | TC-07–08, TC-12, UAT-03 |
| Missing checkout details accepted | High | TC-09–11 |
| Wrong product selection from sorting/details | Medium | TC-05–06 and UAT-02 |
| Public demo changes or is unavailable | Medium | Record timestamp/environment; distinguish environment failure from a defect |

## Approach and completion rules

- Use positive/negative equivalence classes for login and field validation; use state transitions for cart and checkout; use shopper goals for simulated UAT.
- Run two low-volume Playwright scenarios in Chromium, sequentially with no retries. Start manual cases from isolated sessions.
- Entry: demo reachable, public accounts available, browser installed, fictional data ready.
- Record Pass only when every expected result is observed; Fail for a reproducible mismatch; Blocked when setup prevents execution; Not Run when unexecuted.
- Portfolio delivery: all requested artifacts present, scripts runnable, evidence and limitations recorded. This does not require inventing results for unexecuted cases.
- Proposed test-cycle exit: execute all 15 cases and both automated scenarios, investigate failures, and document unresolved high-impact issues. This exit is **not met** while manual cases remain Not Run.
- Real UAT acceptance would require an actual stakeholder to review requirements and sign off; none exists in this practice project.
