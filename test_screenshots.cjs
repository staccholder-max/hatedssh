const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('http://localhost:5173');

  // Click "ENTER HUB"
  try {
    await page.waitForSelector('button:has-text("ENTER HUB")', { timeout: 3000 });
    await page.click('button:has-text("ENTER HUB")');
    await page.waitForTimeout(1000);
  } catch (e) {
    console.log("No ENTER HUB button");
  }

  // Go to Games tab
  await page.click('text="Games"');
  await page.waitForTimeout(1000);

  // Take screenshot of Games tab (Latest Intel is here or somewhere)
  await page.screenshot({ path: 'games_tab.png' });

  // Hover over the first "VIEW ALL" button to trigger the color change
  try {
    await page.hover('button:has-text("VIEW ALL")');
    await page.waitForTimeout(500);
    await page.screenshot({ path: 'games_tab_hover.png' });
  } catch (e) {
    console.log("No VIEW ALL button found");
  }

  // Go to Script tab
  await page.click('text="Script"');
  await page.waitForTimeout(1000);

  // Take screenshot of Script tab (GET SCRIPT banner is here)
  await page.screenshot({ path: 'script_tab.png' });

  await browser.close();
})();
