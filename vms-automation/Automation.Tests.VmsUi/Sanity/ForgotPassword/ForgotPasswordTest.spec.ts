import { test, expect } from '@playwright/test';
import { config } from '../../envConfig';
import { ForgetPasswordComponent } from '../../Locators/ForgotPasswordPage';

const { resetPasswordEmail, adminUrl, volunteerUrl } = config;
test.use({ storageState: undefined });
test.describe('@Sanity - VMS- User ForgotPassword', () => {
  let forgetPasswordPage: ForgetPasswordComponent;

  test.beforeEach(async ({ page }) => {
    forgetPasswordPage = new ForgetPasswordComponent(page);
    // await page.goto(admin_homeUrl);
    // await expect(forgetPasswordPage.homeIcon).toBeVisible();
  });

  test('User should be able to forget password for admin panel', async ({ page }) => {
    await page.goto(adminUrl, { waitUntil: 'domcontentloaded' });
    await page.waitForURL('**/#/login-admin', { timeout: 30000 });
    await forgetPasswordPage.forgotPasswordactions(resetPasswordEmail);
    await expect(forgetPasswordPage.backToLoginButton).toBeVisible();
  });

  test('User should be able to forget password for volunteer panel', async ({ page }) => {
    await page.goto(volunteerUrl, { waitUntil: 'load' });
    await page.waitForURL('**/#/login', { timeout: 15000 });
    await expect(forgetPasswordPage.switchToManagerView).toBeVisible();
  });
});
