import { Page } from '@playwright/test';
export class BasePage {
  constructor(protected page: Page) {}
async getTitle() {
    return this.page.title();
  }
  async getUrl() {
        return this.page.url();
    }

    async checkTextIsVisible(text: string) {
        return this.page.getByText(text).isVisible();
    }

    async clickContactLink() {
        await this.page.click('a[href="#/contact"]');
    }

  async login(username: string, password: string) {
    await this.page.getByRole('link', { name: 'Login' }).click();
    await this.page.fill('input[id="loginUserName"]', username);
    await this.page.fill('input[id="loginPassword"]', password);
    await this.page.click('button[type="submit"]');
  }

  // issue 1:
  async getUsername() {
    const usernameElement = await this.page.getByRole('link', {name: "Cameron"});
    console.log(await usernameElement.textContent() ?? await usernameElement.inputValue());
    return await usernameElement.textContent(); // returns typed value
  }

  async getLoginButtonText() {
    const loginButtonElement = await this.page.getByRole('link', { name: 'Login' });
    return loginButtonElement.textContent();
  }

  // issue 2:
  async getErrorMessage() {
    const errorMessage = await this.page.locator('#login-error');
    return errorMessage.textContent();
  }
  async getSuccessMessage() {
        const successMessage = await this.page.waitForSelector('.alert-success');
        return successMessage.textContent();
    }

  async logout() {
    await this.page.getByRole('link', { name: 'Logout' }).click();
    await this.page.locator('a').filter({ hasText: /^Logout$/ }).click();
  }
   async waitForTimeout(milliseconds: number) {
        await this.page.waitForTimeout(milliseconds);
    }

}

