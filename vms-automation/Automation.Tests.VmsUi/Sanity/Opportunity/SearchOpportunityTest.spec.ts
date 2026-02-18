import { expect, test, BrowserContext, Page } from '@playwright/test';
import { SearchOpportunityComponent } from '../../Locators/SearchOpportunityPage';
import { config } from '../../envConfig';

const { adminUrl, emailVolunteer, passwordVolunteer } = config;

test.describe('@Sanity - VMS- Verify general functionality of the My seach opportunities page', () => {
  let context: BrowserContext;
  let page: Page;
  let searchOpportunityPage: SearchOpportunityComponent;

  test.beforeAll(async ({ browser }) => {
    context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    page = await context.newPage();
    searchOpportunityPage = new SearchOpportunityComponent(page);
    // await page.goto(admin_homeUrl);
    // await expect(searchOpportunityPage.homeIcon).toBeVisible();
    await page.goto(adminUrl, { waitUntil: 'domcontentloaded' });
    await searchOpportunityPage.switchToVolunteerView(emailVolunteer, passwordVolunteer);
  });
  test.afterAll(async () => {
    await context.close();
  });

  test('Navigate to search opportunities page', async ({}) => {
    await searchOpportunityPage.navigatetoSearchOpportunities();
    const currentUrl = page.url();
    expect(currentUrl).toContain('main-opportunities');
  });
});
