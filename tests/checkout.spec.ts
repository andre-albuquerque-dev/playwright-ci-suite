import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { users } from '../fixtures/test-users';

test.describe('Checkout', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(users.standard.username, users.standard.password);
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addItemToCartByName('Sauce Labs Backpack');
    await page.locator('.shopping_cart_link').click();
    await page.locator('[data-test="checkout"]').click();
  });

  test('completing checkout with valid info shows confirmation', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.fillInfo('André', 'Albuquerque', '60000-000');
    await checkoutPage.continueButton.click();
    await checkoutPage.finishButton.click();
    await expect(checkoutPage.completeHeader).toContainText('Thank you');
  });

  test('missing postal code blocks checkout', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.fillInfo('André', 'Albuquerque', '');
    await checkoutPage.continueButton.click();
    await expect(checkoutPage.errorMessage).toContainText('Postal Code is required');
  });
});