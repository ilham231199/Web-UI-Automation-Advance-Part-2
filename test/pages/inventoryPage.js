const { By, until } = require('selenium-webdriver');

class InventoryPage {
    constructor(driver) {
        this.driver = driver;
        this.sortSelect = By.className('product_sort_container');
    }

    async isLoaded() {
        await this.driver.wait(until.elementLocated(this.sortSelect), 5000);
    }

    async sortByNameAZ() {
        const dropdown = await this.driver.findElement(this.sortSelect);
        await dropdown.sendKeys('Name (A to Z)');
    }
}

module.exports = InventoryPage;
