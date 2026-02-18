// scripts/saveSession.ts
import { chromium } from '@playwright/test';
import * as dotenv from 'dotenv';
dotenv.config();

(async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();

  await page.goto('https://ui-testing.initlive.com/volunteer/#/login');

  // Fill in login form
  await page.fill('[data-cy="login_email_address"]', process.env.EMAIL_VOLUNTEER!);
  await page.fill('[data-cy="login_password"]', process.env.VOLUNTEER_PASSWORD!);
  await page.click('[data-cy="login_button"]');

  // Wait for successful redirect
  await page.waitForURL('**/#/home', { timeout: 15000 });

  // Save authenticated session
  await page.context().storageState({ path: 'storage/admin.json' });
  await browser.close();
})();
