import { test, expect } from './fixtures/fixtures';

test.describe('Contact Tests', () => {

  test('Contact form submission', async ({ contactPage }) => {
    //navigate to contact page
    await contactPage.navigate();

    // Fill in the contact form
    await contactPage.fillContactForm('John', 'Doe', 'john.doe@example.com', '1234567890', 'This is a test message.');

    // Submit the form
    await contactPage.submitForm();

    // Verify the success message content
    const successMessageText = await contactPage.getSuccessMessage();
    expect(successMessageText).toContain('Thanks John, we appreciate your feedback.');
  });


  test('Submit Contact form after validation error', async ({ contactPage }) => {
    //navigate to contact page
    await contactPage.navigate();

    // Fill in the contact form
    await contactPage.fillContactForm(' ', ' ', ' ', ' ', ' ');

    // Check for validation errors
    expect(await contactPage.checkTextIsVisible('Forename is required')).toBe(true);
    expect(await contactPage.checkTextIsVisible('Email is required')).toBe(true);
    expect(await contactPage.checkTextIsVisible('Message is required')).toBe(true);

    // Fill in the contact form
    await contactPage.fillContactForm('John', 'Doe', 'john.doe@example.com', '1234567890', 'This is a test message.');

    // Submit the form
    await contactPage.submitForm();

    // Verify the success message content
    const successMessageText = await contactPage.getSuccessMessage();
    expect(successMessageText).toContain('Thanks John, we appreciate your feedback.');
  });

  test('Login and complete contact form', async ({ homePage, contactPage }) => {
    // Perform login
    await homePage.navigate();
    await homePage.login('Cameron', 'letmein');

    // Navigate to contact page
    await contactPage.navigate();

    // Fill out the contact form
    await contactPage.fillContactForm('Cameron', 'Bradley', 'john.doe@example.com', '1234567890', 'This is a test message.');

    // Submit the form
    await contactPage.submitForm();

    // Verify success message
    const successMessage = await contactPage.getSuccessMessage();
    expect(successMessage).toContain('Thanks Cameron, we appreciate your feedback.');
  });

});
