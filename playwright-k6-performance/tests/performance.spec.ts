import { test, expect } from "@playwright/test";

const requestNumber = "4692";
const inheritanceId = "5891a459-3882-486c-890f-44f5340f2f09";
// Run the test 50 times to simulate load (50 iterations x 10 workers = 500 total requests)
test.describe.configure({ mode: 'parallel' });

for (let i = 1; i <= 50; i++) {

  // Dashboard Page Load Test
  test(`measure dashboard page load under stress - iteration ${i}`, async ({ page }) => {
    const start = Date.now();

    await page.goto("https://qa-squadb-merath.web.azm-dev.com/dashboard");

    // Wait until data table is visible
    await page.waitForSelector("//div[@class='flex flex-wrap gap-6 my-12']");

    const duration = Date.now() - start;
    console.log(`⏱ [Iteration ${i}] Dashboard load time: ${duration}ms`);

    // Example threshold: 5s
    expect(duration).toBeLessThan(5000);
  });

  // My Orders Page Load Test
  test(`measure my orders page load under stress - iteration ${i}`, async ({ page }) => {
    const start = Date.now();

    await page.goto("https://qa-squadb-merath.web.azm-dev.com/my-orders");

    // Wait until orders table is visible
    await page.waitForSelector("//div[@class='pt-6']");

    const duration = Date.now() - start;
    console.log(`⏱ [Iteration ${i}] My Orders page load time: ${duration}ms`);

    // Example threshold: 5s
    expect(duration).toBeLessThan(5000);
  });

  // Estate Inventory Page Load Test
  test(`measure estate inventory page load under stress - iteration ${i}`, async ({ page }) => {
    const start = Date.now();

    await page.goto(`https://qa-squadb-merath.web.azm-dev.com/my-orders/order/${inheritanceId}?requestNumber=${requestNumber}`);

    // Wait until inventory content is visible
    await page.waitForSelector("//div[@class='px-6']");

    const duration = Date.now() - start;
    console.log(`⏱ [Iteration ${i}] Estate Inventory page load time: ${duration}ms`);

    // Example threshold: 5s
    expect(duration).toBeLessThan(5000);
  });
}
