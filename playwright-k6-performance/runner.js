import { exec } from "child_process";
import { runCLI } from "@playwright/test";

// Run k6 load test
const k6 = exec("k6 run k6/load-test.js");

k6.stdout.on("data", (data) => process.stdout.write(`[k6] ${data}`));
k6.stderr.on("data", (data) => process.stderr.write(`[k6-error] ${data}`));

// When k6 starts, also run Playwright
k6.on("spawn", async () => {
  console.log("🚀 Starting Playwright performance tests in parallel...");
  await runCLI({ config: "playwright.config.ts" }, [process.cwd()]);
});

// When k6 ends, exit
k6.on("close", (code) => {
  console.log(`✅ k6 finished with code ${code}`);
});
