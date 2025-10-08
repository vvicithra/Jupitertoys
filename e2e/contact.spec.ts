import { test, expect } from '@playwright/test';
import { ContactPage } from './pages/ContactPage';
test('Contact form submission', async ({ page }) => {
  // Navigate to the contact page
  const contactPage= new ContactPage(page);
  // Navigate to the contact page
  await contactPage.navigate(); 
    // Fill in the contact form
  await contactPage.fillContactForm('Vici', 'Doe', 'john.doe@example.com', '1234567890', 'This is a test message.');
  // Submit the form
  await contactPage.submitForm();
 // Verify the success message content
  const successMessageText = await contactPage.getSuccessMessage();
  expect(successMessageText).toContain('Thanks Vici, we appreciate your feedback.');
});
