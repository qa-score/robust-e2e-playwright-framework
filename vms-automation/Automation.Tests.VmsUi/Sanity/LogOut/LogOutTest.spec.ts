import { expect, test, BrowserContext, Page } from '@playwright/test';
import { config } from '../../envConfig';
import { LogoutComponent } from '../../Locators/LogOutPage';
import { softReloadAdminDashboard } from '../../HelperMethods/Helper';

const { adminUrl, emailVolunteer, passwordVolunteer } = config;

test.describe('@Sanity - VMS- User Logout', () => {
  let context: BrowserContext;
  let page: Page;
  let logoutPage: LogoutComponent;

  test.beforeAll(async ({ browser }) => {
    context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    page = await context.newPage();
    logoutPage = new LogoutComponent(page);
    await softReloadAdminDashboard(page);
  });
  test.afterAll(async () => {
    await context.close();
  });

  test('User should be able to logout admin panel', async ({}) => {
    // await page.goto(admin_homeUrl);
    // await expect(logoutPage.homeLinkOverHome).toBeVisible();
    await logoutPage.logoutAdmin();
    await page.waitForLoadState('domcontentloaded');
    await logoutPage.emailField.waitFor({ state: 'visible' });
    await expect(logoutPage.emailField).toBeVisible();
  });

  test('User should be able to logout volunteer panel', async ({}) => {
    await page.goto(adminUrl, { waitUntil: 'domcontentloaded' });
    await logoutPage.switchToVolunteerView(emailVolunteer, passwordVolunteer);
    // await loginPage.loginInfo(email, password);
    // await page.waitForLoadState('load');
    // await navigateToAdmin(page);
    await page.waitForURL('**/#/home', { timeout: 60_000 });
    await logoutPage.logout();
    const currentUrl = page.url();
    expect(currentUrl).toContain('login');
  });
});
