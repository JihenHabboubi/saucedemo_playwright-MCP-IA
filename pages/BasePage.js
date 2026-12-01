// @ts-check
import { expect } from '@playwright/test';
export class BasePage {

    /**
   * @param {import('@playwright/test').Page} page
   */

    constructor(page) {

        this.page = page;

        this.usernameInput = page.locator('[data-test="username"]');
        this.passwordInput = page.locator('[data-test="password"]');
        this.loginButton = page.locator('[data-test="login-button"]');
        this.TitleProduct = page.locator('[data-test="title"]');
        this.errormessage = page.locator('[data-test="error"]');
        this.addfirstItem = page.locator('//button[@id="add-to-cart-sauce-labs-backpack"]');
        this.cartItemNumber = page.locator('[data-test="shopping-cart-badge"]');
        this.removeItem = page.locator('//button[@id="remove-sauce-labs-backpack"]');
        this.shoppingCart = page.locator('//a[@class="shopping_cart_link"]');
        this.checkoutButton = page.locator('//button[@id="checkout"]');
        this.firstname = page.getByPlaceholder('First Name');
        this.lastname = page.getByPlaceholder('Last Name');
        this.postalcode = page.getByPlaceholder('Zip/Postal Code');
        this.continueButton = page.locator('[data-test="continue"]');
        this.InformationTitle = page.locator('[data-test="title"]');
        this.finishButton = page.locator('[data-test="finish"]');
        this.successmessage = page.locator('[data-test="complete-header"]');
        this.burgerMenu = page.locator('//button[@id="react-burger-menu-btn"]');
        this.logoutButton = page.locator('//a[@id="logout_sidebar_link"]');
        this.sortingDropdown = page.locator('[data-test="product-sort-container"]');
        this.itemPrice = page.locator('[data-test="inventory-item-price"]');
        this.listOfItem = page.locator('[data-test="inventory-list"]');



    }

    async navigateToApp() {
        await this.page.goto('https://www.saucedemo.com/');
    };

    /**
     * @param {string} username
     * @param {string} password
     */
    async login(username, password) {
        await expect(this.page).toHaveTitle('Swag Labs');
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    };
    async expectLoginOK() {
        await expect(this.page).toHaveURL('https://www.saucedemo.com/inventory.html');
        await expect(this.TitleProduct).toHaveText('Products');
    };

    async expectLogin_UsernameNOTOK() {
        await expect(this.errormessage).toHaveText('Epic sadface: Username is required');

    };
    async expectLogin_PasswordNOTOK() {
        await expect(this.errormessage).toHaveText('Epic sadface: Password is required');

    };

    async expectLogin_InvalidCredentials() {
        await expect(this.errormessage).toHaveText('Epic sadface: Username and password do not match any user in this service');

    };
    async AddToCart() {
        await this.addfirstItem.click();
        await expect(this.cartItemNumber).toHaveText('1');

    };
    async removeFromCart() {
        //await this.AddToCart();
        await this.removeItem.click();
    };

    async checkoutItem() {
        await this.shoppingCart.click();
        await this.checkoutButton.click();
    };



    /**
     * @param {string} FirstName
     * @param {string} lastName
     * @param {string} postalCode
     */
    async fillInForm(FirstName, lastName, postalCode) {

        await expect(this.page).toHaveURL("https://www.saucedemo.com/checkout-step-one.html");
        await expect(this.InformationTitle).toHaveText('Checkout: Your Information');
        await this.firstname.fill(FirstName);
        await this.lastname.fill(lastName);
        await this.postalcode.fill(postalCode);
        await this.continueButton.click();
    };

    async finishcheckout() {
        await expect(this.page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html');
        await expect(this.InformationTitle).toHaveText('Checkout: Overview');
        await this.finishButton.click();
    };

    async ordercompletedcheck() {
        await expect(this.page).toHaveURL('https://www.saucedemo.com/checkout-complete.html');
        await expect(this.InformationTitle).toHaveText('Checkout: Complete!');
        await expect(this.successmessage).toHaveText('Thank you for your order!');

    };

    async logout() {
        await this.burgerMenu.click();
        await this.logoutButton.click();

    };


    /**
     * @param {string | import("@playwright/test").ElementHandle<Node> | readonly string[] | { value?: string; label?: string; index?: number; } | readonly import("@playwright/test").ElementHandle<Node>[] | readonly { value?: string; label?: string; index?: number; }[] | null} option
     */
    async SortAscendingOrder(option) {
        await this.sortingDropdown.click();
        await this.sortingDropdown.selectOption(option);  //sort Price from low to high

        const productPrices = await this.itemPrice.allTextContents();
        //Verify that the prices are sorted in ascending order
        const prices = productPrices.map(price => parseFloat(price.replace('$', '')));
        const sortedPrices = [...prices].sort((a, b) => a - b);
        expect(prices).toEqual(sortedPrices);

    };


    async VerifyProductDetails() {
        const productNames = await this.listOfItem.locator('[data-test="inventory-item-name"]').allTextContents();
        const productDescriptions = await this.listOfItem.locator('[data-test="inventory-item-desc"]').allTextContents();
        const productPrices = await this.listOfItem.locator('[data-test="inventory-item-price"]').allTextContents();

        for (let i = 0; i < productNames.length; i++) {
            console.log(`Product ${i + 1}:`);
            console.log(`Name: ${productNames[i]}`);
            console.log(`Description: ${productDescriptions[i]}`);
            console.log(`Price: ${productPrices[i]}`);
        }
    };

    /**
     * @param {{ toString: () => unknown; }} expectedCount
     */
    async CartbadgeCount(expectedCount) {
        const cartCount = await this.cartItemNumber.textContent();
        expect(cartCount).toBe(expectedCount.toString());
    };


    async verifycartempty() {
        await this.shoppingCart.click();
        await expect(this.page).toHaveURL('https://www.saucedemo.com/cart.html');
        const cartCount = await this.cartItemNumber.count();
        expect(cartCount).toBe(0); // Verify that the cart badge is not present
    };
}

