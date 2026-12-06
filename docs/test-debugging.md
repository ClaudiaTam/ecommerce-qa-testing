# A real test failure investigated

During the screenshot run on 6 December 2026, AUTO-01 failed and AUTO-02 passed.

| Observation | Meaning |
| --- | --- |
| After clicking the cart, the product-name locator matched six items | The assertion still saw the inventory list, where the same locator appears six times |
| The test expected one product name | A locator with multiple matches caused Playwright's strict-mode error |
| The earlier run had passed | One passing run did not establish reliable synchronization |

**Change:** explicitly assert the cart URL before checking cart contents. Also assert the review URL before checking review contents. These assertions wait for the intended page and fail if navigation does not complete; no fixed sleep or automatic retry was added.

This was investigated as a test synchronization issue, not reported as a verified product defect. The subsequent result is recorded in the [execution summary](../results/execution-summary.md). A successful rerun supports this fix but cannot prove the test will never be flaky.

Skill illustrated: separate a test-script failure from a product bug, inspect the error, make a targeted correction, then rerun.
