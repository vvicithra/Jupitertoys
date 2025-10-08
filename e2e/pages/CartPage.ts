import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async navigate() {
    await this.page.goto('https://jupiter.cloud.planittesting.com/#/cart');
  }

  async getCartItems() {
    const maxRetries = 10; // Maximum number of retries
    const retryInterval = 500; // Time (in milliseconds) between retries

    for (let attempt = 1; attempt <= maxRetries; attempt++) {
        const cartItems = await this.page.$$eval('.cart-item', rows =>
            rows.map(row => {
                // Select the first <td> in the row, which contains the item name
                const itemCell = row.querySelector('td:nth-child(1)');
                return itemCell?.textContent?.trim() || ''; // Extract and clean the text content
            })
        );

        if (cartItems.length > 0) {
            return cartItems;
        }

        await this.page.waitForTimeout(retryInterval); // Wait before retrying
    }
    return [];
}

  async removeItemFromCart(itemName: string) {
    await this.page.locator(`//tr[.//td[normalize-space()='${itemName}']]//a[contains(@class, 'remove-item')]`).click();

    // Wait for the confirmation modal to appear
    const modal = this.page.locator('.popup.modal');
    await modal.waitFor({ state: 'visible' });

    // Click the "Yes" button to confirm the removal
    await modal.locator('.btn.btn-success').click();

    // Wait for the modal to disappear
    await modal.waitFor({ state: 'hidden' });    

}

  async getTotalPrice() {
    const totalPriceText = await this.page.textContent('.total');
    if (totalPriceText === null) {
      throw new Error('Total price element not found');
    }
    const totalPrice = parseFloat(totalPriceText.replace('Total: ', '').trim());
    return totalPrice;
  }

  async proceedToCheckout() {
    await this.page.getByRole('link', { name: 'Check Out' }).click();
  }
}
