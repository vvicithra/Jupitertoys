import { test, expect } from '@playwright/test';
import { HomePage } from './pages/HomePage';

test.describe('Home Tests', () => {
  let homePage: HomePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.navigate();
  });

  test('home page title', async ({ page }) => {
    // Interact with the page
    const title = await homePage.getTitle();

    // Add an assertion on the page title
    expect(title).toBe('Jupiter Toys');
  });

  test('Navigate to contact page from home', async ({ page }) => {
      // Click on the contact link
      await homePage.clickContactLink();

      // retrieve the current URL
      const currentUrl = await homePage.navigate();
    
      // Verify the navigation to the contact page
      expect(currentUrl).toContain('#/contact');
  });
});