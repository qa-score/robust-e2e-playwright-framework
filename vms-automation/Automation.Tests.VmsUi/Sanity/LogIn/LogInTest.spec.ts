import { expect, test, BrowserContext, Page } from '@playwright/test';
import { LoginComponent } from '../../Locators/LogInPage';
import { navigateToAdmin, softReloadAdminDashboard } from '../../HelperMethods/Helper';

test.describe('@Sanity - VMS- User LogIn', () => {
  let context: BrowserContext;
  let page: Page;
  let loginPage: LoginComponent;

  test.beforeAll(async ({ browser }) => {
    context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    page = await context.newPage();
    loginPage = new LoginComponent(page);

    await softReloadAdminDashboard(page);
  });

  test.afterAll(async () => {
    await context.close();
  });

  test('User should be able to login successfully admin pannel', async ({}) => {
    await loginPage.homeLinkOverHome.waitFor({ state: 'visible' });
    await expect(loginPage.homeLinkOverHome).toBeVisible();
  });

  test('User should be able to login successfully volunteer pannel', async ({}) => {
    await navigateToAdmin(page);
    await page.waitForURL('**/#/home', { timeout: 60_000 });
    await loginPage.homeLinkOverVolunteer.waitFor({ state: 'visible' });
    await expect(loginPage.homeLinkOverVolunteer).toBeVisible();
  });
});
