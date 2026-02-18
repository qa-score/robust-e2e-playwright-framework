import { expect, test, BrowserContext, Page } from '@playwright/test';
import { OpportunityComponent } from '../../Locators/OpportunityPage';
import { config } from '../../envConfig';

const { adminUrl, emailVolunteer, passwordVolunteer } = config;

test.describe('@Sanity - VMS- Verify general functionality of the My Opportunities page as opportunity staff member', () => {
  let context: BrowserContext;
  let page: Page;
  let opportunityPage: OpportunityComponent;

  test.beforeAll(async ({ browser }) => {
    context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    page = await context.newPage();
    opportunityPage = new OpportunityComponent(page);

    // await page.goto(admin_homeUrl);
    // await expect(opportunityPage.homeIcon).toBeVisible();

    await page.goto(adminUrl, { waitUntil: 'domcontentloaded' });
    await opportunityPage.switchToVolunteerView(emailVolunteer, passwordVolunteer);
    await opportunityPage.volunteersOpportunitiesnav();
  });

  test.afterAll(async () => {
    await context.close();
  });

  test('Login as an Opportunity Staff Member (volunteer) and navigate to the My Opportunities page', async ({}) => {
    const currentUrl = page.url();
    expect(currentUrl).toContain('main-myevents');
  });

  test('Open the dropdown menu on the right side of an opportunity card', async () => {
    await opportunityPage.volunteerOppotunityopen();
    await expect(opportunityPage.myOpportunitiesdropdown).toBeVisible();
  });

  test('Open the overview modal from dropdown menu', async () => {
    //await opportunityPage.volunteerOppotunityopen();
    await opportunityPage.volunteerOppmyOverviewoption();
    await opportunityPage.volunteeerOppmyOverviewmodal();
    await expect(opportunityPage.additionDetailsButton).toBeVisible();
  });

  test('Open the add hours modal from dropdown menu', async () => {
    await opportunityPage.volunteerOppotunityopen();
    await opportunityPage.volunteerOppaddhoursmodal();
    await expect(opportunityPage.dateField).toBeVisible();
    await opportunityPage.closeModal();
  });

  test('Open the opportunity view page from dropdown menu', async ({}) => {
    await opportunityPage.volunteerOppotunityopen();
    await opportunityPage.volunteerOppviewpagemodal();
    const currentUrl = page.url();
    expect(currentUrl).toContain('join-party');
  });

  test('Open the remove from opportunity modal from dropdown menu', async () => {
    //await opportunityPage.volunteerOppotunityopen();
    await opportunityPage.volunteerOppremovemodal();
    await expect(opportunityPage.removeModal).toBeVisible();
    await opportunityPage.closeRemoveModal();
  });

  test('Click the opportunity card', async () => {
    await opportunityPage.backToOpportunities();
    await opportunityPage.volunteerOppotunityopen();
    await opportunityPage.volunteerOppcard();
    await expect(opportunityPage.additionDetailsButton).toBeVisible();
  });
  test('Login as an Opportunity Manager and navigate to opportunities.', async ({}) => {
    const currentUrl = page.url();
    expect(currentUrl).toContain('main-myevents');
  });
});
