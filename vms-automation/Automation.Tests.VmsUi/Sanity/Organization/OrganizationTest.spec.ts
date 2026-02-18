import { expect, test, BrowserContext, Page } from '@playwright/test';
import { OrganizationComponent } from '../../Locators/OrganizationPage';
import { softReloadAdminDashboard } from '../../HelperMethods/Helper';

test.describe('@Sanity - VMS- Verify the general functionality of the My Organizations page works as intended.', () => {
  let context: BrowserContext;
  let page: Page;
  let organizationPage: OrganizationComponent;

  test.beforeAll(async ({ browser }) => {
    context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    page = await context.newPage();
    organizationPage = new OrganizationComponent(page);
    // await page.goto(admin_homeUrl);
    // await expect(organizationPage.locators.homeIcon).toBeVisible();

    await softReloadAdminDashboard(page);
    await organizationPage.navigatetoMyorganization();
  });

  test.afterAll(async () => {
    await context.close();
  });

  test('Navigate to the My Organizations tab at the top of the page.', async ({}) => {
    //await organizationPage.navigatetoMyorganization();
    await expect(organizationPage.locators.organizationNavbarLink).toBeVisible();
    const currentUrl = page.url();
    expect(currentUrl).toContain('#DASHBOARD');
  });

  test('Verify switching organizations', async ({}) => {
    //await organizationPage.navigatetoMyorganization();
    await organizationPage.clickSwitchOrganizationLink();
    await organizationPage.selectOrganization();
    await expect(organizationPage.locators.homeIcon).toContainText('TestBench UI Automation 01');
  });
});
