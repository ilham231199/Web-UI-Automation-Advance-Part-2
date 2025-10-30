const fs = require('fs-extra');
const { PNG } = require('pngjs');
const pixelmatch = require('pixelmatch');
const { createDriver } = require('../utils/driverSetup');

describe('Visual Testing - SauceDemo Login Page', function () {
    this.timeout(60000);
    let driver;

    before(async () => {
        driver = await createDriver();
    });

    after(async () => {
        if (driver) await driver.quit();
    });

    it('should match login page screenshot', async () => {
        await driver.get('https://www.saucedemo.com/');

        const image = await driver.takeScreenshot();
        const actualPath = 'test/visual/actual/login.png';
        const baselinePath = 'test/visual/baseline/login.png';
        const diffPath = 'test/visual/diff/login_diff.png';

        const imgBuffer = Buffer.from(image, 'base64');
        fs.writeFileSync(actualPath, imgBuffer);

        if (!fs.existsSync(baselinePath)) {
            console.log('Baseline not found. Creating new baseline...');
            fs.copyFileSync(actualPath, baselinePath);
            return;
        }

        const baseline = PNG.sync.read(fs.readFileSync(baselinePath));
        const actual = PNG.sync.read(fs.readFileSync(actualPath));
        const { width, height } = baseline;
        const diff = new PNG({ width, height });

        const numDiffPixels = pixelmatch(baseline.data, actual.data, diff.data, width, height, { threshold: 0.1 });
        fs.writeFileSync(diffPath, PNG.sync.write(diff));

        if (numDiffPixels > 0) {
            throw new Error(`Visual differences found: ${numDiffPixels} pixels`);
        }
    });
});
