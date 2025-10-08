import { test, expect } from './fixtures/fixtures';

// Group all cart-related tests under a single describe block
test.describe('Cart Tests', () => {
  
    // Test case: Add a single item to the cart and verify the cart count
    test('Add item to cart and verify cart count', async ({ shopPage }) => {
        // Navigate to the shop page
        await shopPage.navigate();

        // Add "Stuffed Frog" to the cart
        await shopPage.addItemToCart('Stuffed Frog');

        // Retrieve the cart item count
        const cartItemCount = await shopPage.getCartItemCount();

        // Verify that the cart contains 1 item
        expect(cartItemCount).toBe(1);
    });
      
    // Test case: Add multiple items to the cart and verify the cart count
    test('Add multiple items to cart and verify cart count', async ({ shopPage }) => {
        // Navigate to the shop page
        await shopPage.navigate();

        // Add "Stuffed Frog" to the cart
        await shopPage.addItemToCart('Stuffed Frog');

        // Add "Fluffy Bunny" to the cart
        await shopPage.addItemToCart('Fluffy Bunny');

        // Retrieve the cart item count
        const cartItemCount = await shopPage.getCartItemCount();

        // Verify that the cart contains 2 items
        expect(cartItemCount).toBe(2);
    });
    
    // Test case: Remove an item from the cart and verify the cart count
    test('Remove item from cart and verify cart count', async ({ shopPage, cartPage }) => {
        // Navigate to the shop page
        await shopPage.navigate();

        // Add "Stuffed Frog" to the cart
        await shopPage.addItemToCart('Stuffed Frog');

        // Navigate to the cart page
        await cartPage.navigate();

        // Remove "Stuffed Frog" from the cart
        await cartPage.removeItemFromCart('Stuffed Frog');

        // Retrieve the list of items in the cart
        const cartItems = await cartPage.getCartItems();

        // Verify that "Stuffed Frog" is no longer in the cart
        expect(cartItems).not.toContain('Stuffed Frog');
    });
    
    // Test case: Verify the total price of items in the cart
    test('Verify total price in cart', async ({ shopPage, cartPage }) => {
        // Navigate to the shop page
        await shopPage.navigate();

        // Add "Stuffed Frog" to the cart
        await shopPage.addItemToCart('Stuffed Frog');

        // Add "Fluffy Bunny" to the cart
        await shopPage.addItemToCart('Fluffy Bunny');

        // Navigate to the cart page
        await cartPage.navigate();

        // Retrieve the total price of items in the cart
        const totalPrice = await cartPage.getTotalPrice();

        // Verify that the total price is greater than 0
        expect(totalPrice).toBeGreaterThan(0);
    });

    // Test case: Add multiple quantities of the same item to the cart
    test('Add multiple quantities of the same item to the cart', async ({ shopPage, cartPage }) => {
        // Navigate to the shop page
        await shopPage.navigate();

        // Add "Stuffed Frog" to the cart twice
        await shopPage.addItemToCart('Stuffed Frog');
        await shopPage.addItemToCart('Stuffed Frog');

        // Navigate to the cart page
        await cartPage.navigate();

        // Verify that the quantity of "Stuffed Frog" is 2
        const stuffedFrogQuantity = await cartPage.getItemQuantity('Stuffed Frog');
        expect(stuffedFrogQuantity).toBe(2);
    });

    test('Verify cart is empty on initial load', async ({ cartPage }) => {
        // Navigate to the cart page
        await cartPage.navigate();
    
        // Retrieve the list of items in the cart
        const cartItems = await cartPage.getCartItems();
    
        // Verify that the cart is empty
        expect(cartItems.length).toBe(0);
    });

    test('Verify cart persists after page refresh', async ({ shopPage, cartPage }) => {
        // Navigate to the shop page
        await shopPage.navigate();
    
        // Add "Stuffed Frog" to the cart
        await shopPage.addItemToCart('Stuffed Frog');
    
        // Navigate to the cart page
        await cartPage.navigate();
    
        // Retrieve the list of items in the cart
        const initialCartItems = await cartPage.getCartItems();
        expect(initialCartItems).toContain('Stuffed Frog');
    
        // Refresh the cart page
        await cartPage.navigate();
    
        // Retrieve the list of items in the cart again
        const refreshedCartItems = await cartPage.getCartItems();
    
        // Verify that the cart contents persist
        expect(refreshedCartItems).toContain('Stuffed Frog');
    });
    
});
