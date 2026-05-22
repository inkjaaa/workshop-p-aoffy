import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/login-page';
import { ProductListPage } from '../../pages/product-list-page';
import { ProductDetailPage } from '../../pages/product-detail-page';

test.describe('Product', async () => {
    let loginPage: LoginPage;
    let productListPage: ProductListPage;
    let productDetailPage: ProductDetailPage;


    test.beforeEach('open web Saucedemo', async ({page}) => {
        loginPage = new LoginPage(page);
        productListPage = new ProductListPage(page);
        productDetailPage = new ProductDetailPage(page);

        await page.goto('https://www.saucedemo.com/');
        await loginPage.fillInUsername('standard_user');
        await loginPage.fillInPassword('secret_sauce');
        await loginPage.clickLogin();
    });
    
    test('Case 5: คลิก product แรก → verify ชื่อและราคา', async () => {
        const firstProductName = await productListPage.getFirstProductName()
        const firstProductPrice = await productListPage.getFirstProductPrices();

        await productListPage.clickGoToDetailFirstProduct();

        await expect(productDetailPage.productName).toHaveText(firstProductName);
        await expect(productDetailPage.productPrice).toHaveText(firstProductPrice);
    });


    test('case 6: Sort Z→A then verify first product changed', async () => {
        await productListPage.clickSortZA();

        await expect(productListPage.firstProductNames).toHaveText('Test.allTheThings() T-Shirt (Red)');
    });


    test('Case 7: Add 2 items → cart badge shows 2', async () => {
        await productListPage.clickAddSauceLabsBackpackToCart();
        await productListPage.clickAddSauceLabsBikeLightToCart();

        await expect(productListPage.cartBadge).toHaveText('2');
    });


    test('Case 8: Click Add to cart → button changes to Remove', async () => {
        await productListPage.clickAddSauceLabsBackpackToCart();

        await expect(productListPage.removeSauceLabsBackpackToCartButton).toHaveText('Remove');
    });
});
