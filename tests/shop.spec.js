const { test, expect } = require('@playwright/test');

// Public demo credentials displayed by SauceDemo; these are not private secrets.
async function login(page, username) {
  await page.goto('/');
  await page.getByTestId('username').fill(username);
  await page.getByTestId('password').fill('secret_sauce');
  await page.getByTestId('login-button').click();
}

test('AUTO-01 | standard customer completes a one-item demo checkout', async ({ page }, testInfo) => {
  await login(page, 'standard_user');
  await expect(page).toHaveURL(/\/inventory\.html$/);
  const product = page.getByTestId('inventory-item').filter({ hasText: 'Sauce Labs Backpack' });
  const priceText = await product.getByTestId('inventory-item-price').innerText();
  const price = Number(priceText.replace('$', ''));
  expect(Number.isFinite(price)).toBe(true);
  expect(price).toBeGreaterThan(0);
  await product.getByRole('button', { name: 'Add to cart' }).click();
  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
  await page.getByTestId('shopping-cart-link').click();
  await expect(page).toHaveURL(/\/cart\.html$/);
  await expect(page.getByTestId('inventory-item-name')).toHaveText('Sauce Labs Backpack');
  await expect(page.getByTestId('inventory-item-price')).toHaveText(priceText);
  await expect(page.getByTestId('item-quantity')).toHaveText('1');
  await page.screenshot({ path: testInfo.outputPath('01-cart.png'), fullPage: true });
  await page.getByTestId('checkout').click();
  await page.getByTestId('firstName').fill('Demo');
  await page.getByTestId('lastName').fill('Tester');
  await page.getByTestId('postalCode').fill('00000');
  await page.getByTestId('continue').click();
  await expect(page).toHaveURL(/\/checkout-step-two\.html$/);
  await expect(page.getByTestId('inventory-item-name')).toHaveText('Sauce Labs Backpack');
  const amount = async id => Number((await page.getByTestId(id).innerText()).split('$')[1]);
  expect(await amount('subtotal-label')).toBeCloseTo(price, 2);
  const tax = await amount('tax-label');
  expect(Number.isFinite(tax)).toBe(true);
  expect(tax).toBeGreaterThanOrEqual(0);
  expect(await amount('total-label')).toBeCloseTo(price + tax, 2);
  await page.screenshot({ path: testInfo.outputPath('02-totals.png'), fullPage: true });
  await page.getByTestId('finish').click();
  await expect(page).toHaveURL(/\/checkout-complete\.html$/);
  await expect(page.getByTestId('complete-header')).toHaveText('Thank you for your order!');
  await expect(page.getByTestId('shopping-cart-badge')).toHaveCount(0);
  await page.screenshot({ path: testInfo.outputPath('03-confirmation.png'), fullPage: true });
});

test('AUTO-02 | locked-out customer cannot enter inventory', async ({ page }, testInfo) => {
  await login(page, 'locked_out_user');
  await expect(page.getByTestId('error')).toContainText('Sorry, this user has been locked out.');
  await expect(page.getByTestId('login-button')).toBeVisible();
  await expect(page).not.toHaveURL(/\/inventory\.html/);
  await page.screenshot({ path: testInfo.outputPath('04-locked-account.png'), fullPage: true });
});
