import { Page, Locator } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly cartItems: Locator;
  readonly checkoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartItems = page.locator('.cart_item');
    this.checkoutButton = page.locator('[data-test="checkout"]');
  }

  removeItemByName(name: string) {
    return this.page
      .locator('.cart_item')
      .filter({ hasText: name })
      .locator('button', { hasText: 'Remove' })
      .click();
  }

  async goToCheckout() {
    await this.checkoutButton.click();
  }
}