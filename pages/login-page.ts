import { expect, type Locator, type Page } from '@playwright/test';
export class LoginPage {
    readonly page: Page;
    readonly filedUsername: Locator;
    readonly fieldPassword: Locator;
    readonly loginButton: Locator;
    readonly errorMassage: Locator

    constructor(page: Page) {
        this.page = page;
        this.filedUsername = page.locator('[data-test="username"]');
        this.fieldPassword = page.locator('[data-test="password"]');
        this.loginButton = page.locator('[data-test="login-button"]');
        this.errorMassage = page.locator('[data-test="error"]');
    }

    async goToSaucedemoLoginPage() {
      await this.page.goto('https://www.saucedemo.com/');
    }
    
    async fillInUsername(username: string) {
        await this.filedUsername.waitFor({ state: 'visible' });
        await this.filedUsername.fill(username);
    }

    async fillInPassword(password: string) {
        await this.fieldPassword.waitFor({ state: 'visible' });
        await this.fieldPassword.fill(password);
    }

    async clickLogin() {
        await this.loginButton.waitFor({ state: 'visible' });
        await this.loginButton.click();
    }
    
    // async errorMassage(error: string) {
    //     await expect(this.errorMassageBox).toHaveText(error)
    // }
}