import { expect, test, BrowserContext, Page } from '@playwright/test';
import { OrganizationManagerGeneralSettingsComponent } from '../../Locators/OrganizationManagerGeneralSettingsPage';
import { softReloadAdminDashboard } from '../../HelperMethods/Helper';

test.describe("@Sanity - VMS- 'Organization Manager General Settings' Page- Sanity Test", () => {
  let context: BrowserContext;
  let page: Page;
  let organizationManagerGeneralSettingsPage: OrganizationManagerGeneralSettingsComponent;

  test.beforeAll(async ({ browser }) => {
    context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    page = await context.newPage();
    organizationManagerGeneralSettingsPage = new OrganizationManagerGeneralSettingsComponent(page);

    // await page.goto(admin_homeUrl);
    // await expect(organizationManagerGeneralSettingsPage.locators.homeIcon).toBeVisible();
    await softReloadAdminDashboard(page);
    await organizationManagerGeneralSettingsPage.navigateToGeneralSettingsTab();
  });

  test.afterAll(async () => {
    await context.close();
  });

  test('Login as Organization Manager and naviagte to General Settings page, verify settings page is working as expected', async ({}) => {
    //await organizationManagerGeneralSettingsPage.navigateToGeneralSettingsTab();
    const currentPageUrl = page.url();
    expect(currentPageUrl).toContain('SETTINGS');
  });

  test.skip('Change Active Hours and click on Save', async () => {
    //await organizationManagerGeneralSettingsPage.navigateToGeneralSettingsTab();
    await expect(
      organizationManagerGeneralSettingsPage.locators.activeContributionStatus
    ).toBeVisible();
    await expect(organizationManagerGeneralSettingsPage.locators.valueOfHours).toBeVisible();
    await organizationManagerGeneralSettingsPage.changeValueOfACSMonthsandClickOnSave();
  });

  test.skip('Change Value of Hours', async () => {
    //await organizationManagerGeneralSettingsPage.navigateToGeneralSettingsTab();
    await expect(
      organizationManagerGeneralSettingsPage.locators.activeContributionStatus
    ).toBeVisible();
    await expect(organizationManagerGeneralSettingsPage.locators.valueOfHours).toBeVisible();
    await organizationManagerGeneralSettingsPage.changeValueOfHoursandClickOnSave();
  });

  test.skip('Change currency', async () => {
    //await organizationManagerGeneralSettingsPage.navigateToGeneralSettingsTab();
    await expect(
      organizationManagerGeneralSettingsPage.locators.activeContributionStatus
    ).toBeVisible();
    await expect(organizationManagerGeneralSettingsPage.locators.valueOfHours).toBeVisible();
    await organizationManagerGeneralSettingsPage.changeCurrency();
  });

  test.skip('Add Multiple Values', async () => {
    //await organizationManagerGeneralSettingsPage.navigateToGeneralSettingsTab();
    await expect(
      organizationManagerGeneralSettingsPage.locators.activeContributionStatus
    ).toBeVisible();
    await expect(organizationManagerGeneralSettingsPage.locators.valueOfHours).toBeVisible();
    await organizationManagerGeneralSettingsPage.AddEditValues();
  });

  test('View the Organization Volunteers list and enable the Value of Hours and ACS data columns', async () => {
    //await organizationManagerGeneralSettingsPage.navigateToGeneralSettingsTab();
    await expect(
      organizationManagerGeneralSettingsPage.locators.activeContributionStatus
    ).toBeVisible();
    //await expect(organizationManagerGeneralSettingsPage.locators.valueOfHours).toBeVisible();
    await organizationManagerGeneralSettingsPage.VolunteersListViewValueofHoursandACSData();
  });

  test('View the Volunteer Profile> Giving summary tab', async () => {
    //await organizationManagerGeneralSettingsPage.navigateToGeneralSettingsTab();
    //await organizationManagerGeneralSettingsPage.closeHoursModal();
    await organizationManagerGeneralSettingsPage.VolunteerProfileViewGivingSummaryTab();
    await expect(organizationManagerGeneralSettingsPage.locators.givingSummaryTab).toHaveText(
      'Giving Summary '
    );
    //await organizationManagerGeneralSettingsPage.VolunteerProfileViewGivingSummaryTab();
  });

  test('View reports and imports page', async () => {
    await organizationManagerGeneralSettingsPage.closeModal();
    await organizationManagerGeneralSettingsPage.switchOrg();
    await organizationManagerGeneralSettingsPage.navigateToReportsAndImportsTab();
    await expect(organizationManagerGeneralSettingsPage.locators.filterButton).toBeVisible();
    await organizationManagerGeneralSettingsPage.ReportsAndImportsAndDownloadReports();
  });

  test.skip('Turn the Value of Hours toggle to off. View the Volunteer List, Volunteer Profile>Giving Summary, and Reports & Imports page', async () => {
    await organizationManagerGeneralSettingsPage.navigateToGeneralSettingsTab();
    await expect(
      organizationManagerGeneralSettingsPage.locators.activeContributionStatus
    ).toBeVisible();
    //await expect(organizationManagerGeneralSettingsPage.locators.valueOfHours).toBeVisible();
    await organizationManagerGeneralSettingsPage.GeneralSettingsSwitchToggleOffForValueOfHours();
  });
});
