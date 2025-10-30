const { Builder } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');
const chromedriver = require('chromedriver');

async function createDriver() {
  const service = new chrome.ServiceBuilder(chromedriver.path);

  const options = new chrome.Options();
  options.addArguments('--headless=new'); // headless mode (non-GUI)
  options.addArguments('--no-sandbox');
  options.addArguments('--disable-dev-shm-usage');

  // Lokasi Chrome di Windows (ubah jika beda)
  options.setChromeBinaryPath('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe');

  console.log('Launching Chrome WebDriver...');
  const driver = await new Builder()
    .forBrowser('chrome')
    .setChromeOptions(options)
    .setChromeService(service) // ✅ gunakan ini, bukan setDefaultService
    .build();
  console.log('Chrome WebDriver launched!');
  return driver;
}

module.exports = { createDriver };
