import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckoutPage extends BasePage {
    constructor(page: Page) {
        super(page);
    }

    async fillCheckoutDetails(details: { forename: string; surname: string; email: string; address: string; paymentMethod: string, cardNumber: string }) {
        await this.page.fill('#forename', details.forename);
        await this.page.fill('#surname', details.surname);
        await this.page.fill('#email', details.email);
        await this.page.fill('#address', details.address);
        await this.page.selectOption('#cardType', details.paymentMethod); 
        await this.page.fill('#card', details.cardNumber); // Example card number
    } 

    async submitCheckout() {
        await this.page.click('#checkout-submit-btn'); // Update selector as needed
    }

}
