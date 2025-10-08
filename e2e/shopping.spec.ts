// Import the custom test and expect objects from the fixtures
import { test, expect } from './fixtures/fixtures';

// Group all shopping cart-related tests under a single describe block
test.describe('Shopping Cart Tests', () => {

    // Test case: Add items to the cart and complete the checkout process
    test('Add items to cart and complete checkout', async ({ shopPage, cartPage, checkoutPage }) => {
        // Navigate to the shop page
        await shopPage.navigate();

        // Add "Stuffed Frog" to the cart
        await shopPage.addItemToCart('Stuffed Frog');

        // Navigate to the cart page
        await cartPage.navigate();

        // Retrieve the list of items in the cart
        const cartItems = await cartPage.getCartItems();

        // Verify that "Stuffed Frog" is present in the cart
        expect(cartItems).toContain('Stuffed Frog');

        // Proceed to the checkout page
        await cartPage.proceedToCheckout();

        // Fill in the checkout details
        await checkoutPage.fillCheckoutDetails({
            forename: 'John', // Customer's first name
            surname: 'Doe', // Customer's last name
            email: 'john.doe@example.com', // Customer's email address
            address: '123 Test Street', // Customer's address
            paymentMethod: 'Visa', // Payment method
            cardNumber: '4111111111111111' // Credit card number
        });

        // Submit the checkout form
        await checkoutPage.submitCheckout();

        // Verify that the confirmation message is displayed
        const confirmationMessage = await checkoutPage.getSuccessMessage();
        expect(confirmationMessage).toContain('Thanks John, your order has been accepted.');
    });

});
