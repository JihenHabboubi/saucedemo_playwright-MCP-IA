// @ts-check
import { test, expect } from '@playwright/test';
import { BasePage } from '../pages/BasePage';
// Removed unnecessary import

const URL = 'https://www.saucedemo.com/';

test.describe('SauceDemo with valid crediential', () => {
    test.beforeEach(async ({ page }) => {

        const basepage = new BasePage(page);

        await basepage.navigateToApp();
        await basepage.login('visual_user', 'secret_sauce');
        await basepage.expectLoginOK();
    });

    test('TC01 - Login with valid credentials', async ({ page }) => {
        //tested in beforeEach hook
        const basepage = new BasePage(page);

        await basepage.navigateToApp();
        await basepage.login('standard_user', 'secret_sauce');
        await basepage.expectLoginOK();
    })

    

    test('TC03 - Add item to cart', async ({ page }) => {
        const basepage = new BasePage(page);

        await basepage.AddToCart();

    })
    test('TC04 - Remove item from cart', async ({ page }) => {
        const basepage = new BasePage(page);


        await basepage.AddToCart();
        await basepage.removeFromCart();


    })
    test('TC05 - Checkout process', async ({ page }) => {
        const basepage = new BasePage(page);

        await basepage.AddToCart();
        await basepage.checkoutItem();
        await basepage.fillInForm('John', 'Doe', '12345');
        await basepage.finishcheckout();
        await basepage.ordercompletedcheck();
    })

    test('TC06 - Logout', async ({ page }) => {
        const basepage = new BasePage(page);


        await basepage.logout();
    })

    test('TC07 - Verify product sorting', async ({ page }) => {

        const basepage = new BasePage(page);
        await basepage.SortAscendingOrder('lohi');

    })
    test('TC08 - list all product details', async ({ page }) => {
        const basepage = new BasePage(page);


        await basepage.expectLoginOK();
        await basepage.VerifyProductDetails();
    })

    test('TC09 - Verify cart badge count', async ({ page }) => {
        const basepage = new BasePage(page);


        await basepage.AddToCart();
        await basepage.CartbadgeCount('1');



    })
    test('TC10 - Verify error message for empty cart', async ({ page }) => {
        const basepage = new BasePage(page);

        await basepage.AddToCart();
        await basepage.removeFromCart();
        await basepage.verifycartempty();
    })
});

test.describe('SauceDemo with invalid crediential', () => {

    test.beforeEach(async ({ page }) => {

        const basepage = new BasePage(page);

        await basepage.navigateToApp();
    });



    test('TC02 - Login with invalid credentials', async ({ page }) => {
        const basepage = new BasePage(page);

        // Test with empty username
        
        await basepage.login('', 'secret_sauce');
        await basepage.expectLogin_UsernameNOTOK();

        // Test with empty password
        await basepage.login('standard_user', '');
        await basepage.expectLogin_PasswordNOTOK();


        // Test with wrong username and password    
        await basepage.login('standard', 'secret');
        await basepage.expectLogin_InvalidCredentials();


    })


});
