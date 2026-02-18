import { test, expect, BrowserContext, Page } from '@playwright/test';
import { OpportunityGroupComponent } from '../../Locators/OpportunityGroupPage';
import { softReloadAdminDashboard } from '../../HelperMethods/Helper';

test.describe('@Sanity- VMS- Opportunity Group Tab- Sanity Tests', () => {
  let context: BrowserContext;
  let page: Page;
  let opportunityGroupPage: OpportunityGroupComponent;
  test.beforeAll(async ({ browser }) => {
    context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    page = await context.newPage();
    opportunityGroupPage = new OpportunityGroupComponent(page);
    // await page.goto(admin_homeUrl);
    // await expect(opportunityGroupPage.locators.homeIcon).toBeVisible();
    await softReloadAdminDashboard(page);
  });
  test.afterAll(async () => {
    await context.close();
  });

  test('Login as an OM or EM at the opportunity level and navigate to the Groups tab.', async ({}) => {
    await opportunityGroupPage.clickOpportunitiesNavButton();
    await expect(opportunityGroupPage.locators.opportunityLink).toBeVisible();
    await opportunityGroupPage.clickOpportunityLink();
    await expect(opportunityGroupPage.locators.opportunityNavbarLink).toBeVisible();
    await opportunityGroupPage.clickOpportunityGroupsButton();
  });

  test('Click the + button to create a new group. Title the group, select a leader, then select the Account Based option. Click Create Group.', async ({}) => {
    await opportunityGroupPage.createGroupAccountBasedAndCheck().then(async () => {
      await page.waitForLoadState('load');
      await expect(opportunityGroupPage.locators.profileModal).toBeHidden();
    });
  });
  test('Click the + button to create a new group. Title the group, select a leader, then select the Number Based option. Enter a value for total staff committed, then click Create Group.', async ({}) => {
    await opportunityGroupPage.createGroupNumberBasedAndCheck().then(async () => {
      await page.waitForLoadState('load');
      await expect(opportunityGroupPage.locators.profileModal).toBeHidden();
    });
  });
});
