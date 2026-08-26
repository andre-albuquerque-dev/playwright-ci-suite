import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { InventoryPage } from '../pages/inventoryPage';
import { CartPage } from '../pages/cartPage';
import { users } from '../fixtures/test-users';

test.describe('Cart', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(users.standard.username, users.standard.password);
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addItemToCartByName('Sauce Labs Backpack');
    await page.locator('.shopping_cart_link').click();
  });

  test('cart shows the added item', async ({ page }) => {
    const cartPage = new CartPage(page);
    await expect(cartPage.cartItems).toHaveCount(1);
  });

  test('removing an item empties the cart', async ({ page }) => {
    const cartPage = new CartPage(page);
    await cartPage.removeItemByName('Sauce Labs Backpack');
    await expect(cartPage.cartItems).toHaveCount(0);
  });

  test('checkout button navigates to checkout step one', async ({ page }) => {
    const cartPage = new CartPage(page);
    await cartPage.goToCheckout();
    await expect(page).toHaveURL(/checkout-step-one/);
  });
});