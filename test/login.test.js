const { expect } = require('chai');
const { createDriver } = require('../utils/driverSetup');
const LoginPage = require('./pages/loginPage');
const InventoryPage = require('./pages/inventoryPage');

describe('SauceDemo Login and Sort', function () {
    this.timeout(30000);
    let driver;
    let loginPage;
    let inventoryPage;

    before(async () => {
        driver = await createDriver();
        loginPage = new LoginPage(driver);
        inventoryPage = new InventoryPage(driver);
    });

    after(async () => {
        if (driver) await driver.quit();
    });

    it('should login successfully and sort products A-Z', async () => {
        await loginPage.open();
        await loginPage.login('standard_user', 'secret_sauce');
        await inventoryPage.isLoaded();
        await inventoryPage.sortByNameAZ();
        const title = await driver.getTitle();
        expect(title).to.contain('Swag Labs');
    });
});
