import { test, expect, BrowserContext, Page } from '@playwright/test';
import { OpportunityVolunteerComponent } from '../../Locators/OpportunityVolunteerPage';
import { softReloadAdminDashboard } from '../../HelperMethods/Helper';

test.describe("@Sanity- VMS- 'Opportunity Volunteers Tab Section' Page- Sanity Test", () => {
  let context: BrowserContext;
  let page: Page;
  let opportunityVolunteerPage: OpportunityVolunteerComponent;

  test.beforeAll(async ({ browser }) => {
    context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    page = await context.newPage();
    opportunityVolunteerPage = new OpportunityVolunteerComponent(page);
    // await page.goto(admin_homeUrl);
    // await expect(opportunityVolunteerPage.locators.homeIcon).toBeVisible();
    await softReloadAdminDashboard(page);
    await opportunityVolunteerPage.clickOpportunitiesNavButton();
    await opportunityVolunteerPage.clickOpportunityLink();
    await expect(opportunityVolunteerPage.locators.opportunityNavbarLink).toBeVisible();
    await opportunityVolunteerPage.navigateToVolunteersTab();
  });
  test.afterAll(async () => {
    await context.close();
  });

  test('Login as an Organization Manager. Navigate to the Volunteers tab', async () => {
    //await opportunityVolunteerPage.navigateToVolunteersTab();
    await expect(opportunityVolunteerPage.locators.addVolunteerButton).toBeVisible();
  });
  test('VMS- All Volunteers: Take Action Menu - Export to CSV - Click on current columns displaying', async () => {
    //await opportunityVolunteerPage.navigateToVolunteersTab();
    const { fileName } = await opportunityVolunteerPage.exportCurrentColumnsToCSV();
    expect(fileName).toBe('current_view.csv');
  });

  test('VMS- All Volunteers: Take Action Menu - Export to CSV - Click on all columns', async () => {
    //await opportunityVolunteerPage.navigateToVolunteersTab();
    const { fileName } = await opportunityVolunteerPage.exportAllColumnsToCSV();
    expect(fileName).toBe('all_data_columns.csv');
  });

  test('VMS- All Volunteers: Take Action Menu - Export to CSV - Click on customize columns', async () => {
    //await opportunityVolunteerPage.navigateToVolunteersTab();
    const { fileName } = await opportunityVolunteerPage.exportCustomizeColumnsToCSV();
    expect(fileName).toBe('default_name.csv');
  });

  test('VMS- All Volunteers: In the list, add/remove columns', async () => {
    //await opportunityVolunteerPage.navigateToVolunteersTab();
    await opportunityVolunteerPage.removeallColumnsfromList();
    await expect(opportunityVolunteerPage.locators.addVolunteerButton).toBeVisible();
  });

  test('VMS- All Volunteers: Send Message', async () => {
    //await opportunityVolunteerPage.navigateToVolunteersTab();
    await opportunityVolunteerPage.sendMessage();
    await expect(opportunityVolunteerPage.locators.addVolunteerButton).toBeVisible();
    //await opportunityVolunteerPage.closeModal();
  });

  test('VMS- All Volunteers: Send Confirmation Request', async () => {
    //await opportunityVolunteerPage.navigateToVolunteersTab();
    await opportunityVolunteerPage.sendConfirmationMessage();
    await expect(opportunityVolunteerPage.locators.addVolunteerButton).toBeVisible();
    //await opportunityVolunteerPage.closeModal();
  });

  test('VMS- All Volunteers: Opportunties', async () => {
    //await opportunityVolunteerPage.navigateToVolunteersTab();
    await opportunityVolunteerPage.Opportunities();
    await expect(opportunityVolunteerPage.locators.addVolunteerButton).toBeVisible();
  });

  test('VMS- All Volunteers: Remove Opportunities', async () => {
    //await opportunityVolunteerPage.navigateToVolunteersTab();
    await opportunityVolunteerPage.RemoveOpportunities();
    await expect(opportunityVolunteerPage.locators.oppAllVolunteerDelete).toBeVisible();
  });
});
