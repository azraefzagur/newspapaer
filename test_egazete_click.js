const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.goto('http://localhost:3000/');
  
  // Wait for app to load
  await page.waitForSelector('.sidebar-quick-btn[data-page="egazete"]', { timeout: 5000 });
  
  // Click E-Gazetem to open the mode
  await page.click('.sidebar-quick-btn[data-page="egazete"]');
  
  // Wait for the eGazete cards to render
  await page.waitForSelector('[data-egazete-article]', { timeout: 5000 });
  
  // Get all clickable cards
  const cards = await page.$$('[data-egazete-article]');
  console.log(`Found ${cards.length} e-Gazete cards`);
  
  // Click the first card
  console.log("Clicking first card...");
  await cards[0].click();
  
  // Wait a bit
  await new Promise(r => setTimeout(r, 1000));
  
  // Check if article detail modal is visible
  const isModalVisible = await page.evaluate(() => {
    const detail = document.getElementById('article-detail');
    return detail && !detail.hidden;
  });
  
  console.log(`Modal visible after click? ${isModalVisible}`);
  
  if (!isModalVisible) {
    console.log("Checking for console errors...");
  }
  
  await browser.close();
})();
