import { test, expect } from '@playwright/test';
import { HomePage } from './pages/HomePage';

test.describe('Login Tests', () => {
  let homePage: HomePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.navigate();
  });

  test('Login with valid credentials', async ({ page }) => {
    // Perform login
    await homePage.login('Cameron', 'letmein');

    // retrieve the current URL
    const currentUrl = await homePage.navigate();
    // Verify the navigation back to the home page
    expect(currentUrl).toContain('#/');

    // retrieve the current username
    const usernameText = await homePage.getUsername();

    // Verify the username is displayed correctly
    expect(usernameText).toBe('Cameron');
  });

  test('Login with invalid credentials', async ({ page }) => {
    // Perform login with invalid credentials
    await homePage.login('Cameron', 'Pleaseletmein');

    // Verify error message
    const errorMessage = await homePage.getErrorMessage();
    expect(errorMessage).toContain('Your login details are incorrect'); // Adjust this based on the actual error message
  });

  test('Login form empty field validation', async ({ page }) => {
      // Perform login
      await homePage.login('', '');
    
      // Verify error message
      const errorMessage = await homePage.getErrorMessage();
      expect(errorMessage).toContain('Your login details are incorrect'); 
  });


  test('Logout from jupiter toys', async ({ page }) => {
    // Perform login
    await homePage.login('Cameron', 'letmein');

    // retrieve the current username
    const usernameText = await homePage.getUsername();

    // Verify the username is displayed correctly
    expect(usernameText).toBe('Cameron');

    // logout from the application
    await homePage.logout();

    // retrieve the current username
    const loginButtonText = await homePage.getLoginButtonText();

    // Verify the username is displayed correctly
    expect(loginButtonText).toBe('Login');
  });

});
