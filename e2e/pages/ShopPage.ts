import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ShopPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async navigate() {
    await this.page.goto('https://jupiter.cloud.planittesting.com/#/shop');
  }

  async addItemToCart(itemName: string) {
    await this.page.locator(`xpath=//h4[text()='${itemName}']/following-sibling::p/a[contains(@class, 'btn-success')]`).click();
  }

  async getCartItemCount() {
    const cartItemCount = await this.page.textContent('.cart-count');
    return parseInt(cartItemCount || '0', 10);
  }
}
