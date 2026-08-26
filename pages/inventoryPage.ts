import { Page, Locator } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly items: Locator;
  readonly sortDropdown: Locator;
  readonly cartBadge: Locator;

  constructor(page: Page) {
    this.page = page;
    this.items = page.locator('.inventory_item');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.cartBadge = page.locator('.shopping_cart_badge');
  }

  addItemToCartByName(name: string) {
    return this.page
      .locator('.inventory_item')
      .filter({ hasText: name })
      .locator('button', { hasText: 'Add to cart' })
      .click();
  }

  async sortBy(option: string) {
    await this.sortDropdown.selectOption(option);
  }

  async getItemCount() {
    return this.items.count();
  }
}