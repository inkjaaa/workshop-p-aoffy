import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/login-page';



test.describe('Login', () => {
    let loginPage: LoginPage;

    test.beforeEach('open web Saucedemo', async ({page}) => {
        loginPage = new LoginPage(page);

        await loginPage.goToSaucedemoLoginPage();
    });
    
    
    test('Case 1 : Login ด้วย standard_user/secret_sauce → redirect ไปหน้า inventory', async ({page}) => {
        await loginPage.fillInUsername('standard_user');
        await loginPage.fillInPassword('secret_sauce');
        await loginPage.clickLogin();

        await expect(page).toHaveURL(/.*inventory/);
        await expect(page.getByText('Products')).toBeVisible();
    });
    
    
    test('Case 2 : Login ด้วย password ผิด → verify error message ', async () => {
        await loginPage.fillInUsername('standard_user');
        await loginPage.fillInPassword('aaa');
        await loginPage.clickLogin();

        await expect(loginPage.errorMassage).toContainText('Username and password do not match');
    });
    

    test('Case 3 : Login ด้วย Username ว่าง → verify error message', async () => {
        await loginPage.fillInPassword('secret_sauce');
        await loginPage.clickLogin();

        await expect(loginPage.errorMassage).toHaveText('Epic sadface: Username is required');
    });


    test('Case 4 : Login ด้วย locked_out_user → verify error ว่า account ถูก lock', async () => {
        await loginPage.fillInUsername('locked_out_user');
        await loginPage.fillInPassword('secret_sauce');
        await loginPage.clickLogin();
        
        await expect(loginPage.errorMassage).toHaveText('Epic sadface: Sorry, this user has been locked out.');
    });

});