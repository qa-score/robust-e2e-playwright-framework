import { test, expect, BrowserContext, Page } from '@playwright/test';
import { OpportunityGeneralControlsPage } from '../../Locators/OpportunityGeneralControlsPage';
import { softReloadAdminDashboard } from '../../HelperMethods/Helper';
test.describe('@Sanity- VMS- Opportunity General Tab- Sanity Test', () => {
  let context: BrowserContext;
  let page: Page;
  let opportunityGeneralControlsPage: OpportunityGeneralControlsPage;

  test.beforeAll(async ({ browser }) => {
    context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    page = await context.newPage();
    opportunityGeneralControlsPage = new OpportunityGeneralControlsPage(page);

    await softReloadAdminDashboard(page);
    await opportunityGeneralControlsPage.clickOpportunitiesNavButton();
    await opportunityGeneralControlsPage.clickOpportunityLink();
    await expect(opportunityGeneralControlsPage.locators.opportunityNavbarLink).toBeVisible();
  });
  test.afterAll(async () => {
    await context.close();
  });
  test('Login as a OM, EM, or RM. Navigate to the general page of Controls Tab.', async ({}) => {
    await opportunityGeneralControlsPage.clickControlsTab();
    await expect(opportunityGeneralControlsPage.locators.generalPageHeading).toBeVisible();
    await expect(opportunityGeneralControlsPage.locators.generalPageDescription).toBeVisible();
  });
  test('In the Primary Manager section, select a different Primary Manager from the dropdown.', async ({}) => {
    const { selectedManager } = await opportunityGeneralControlsPage.selectPrimaryManager();
    await expect(opportunityGeneralControlsPage.locators.primaryManagerDropdown).toContainText(
      selectedManager
    );
  });
  test('In the timezone section, open the dropdown and select a different timezone.', async () => {
    const { selectedTimezone } = await opportunityGeneralControlsPage.selectTimezone();
    await expect(opportunityGeneralControlsPage.locators.timezoneDropdown).toContainText(
      selectedTimezone
    );
  });
  test('In the Opportunity Date section, modify the Start Date, then click the save option.', async () => {
    await expect(opportunityGeneralControlsPage.locators.opportunityDateSaveButton).toBeDisabled();
    await opportunityGeneralControlsPage.editOpportunityDates(
      opportunityGeneralControlsPage.locators.startDatePicker,
      opportunityGeneralControlsPage.locators.startDateLabel
    );
    await expect(opportunityGeneralControlsPage.locators.opportunityDateSaveButton).toBeDisabled();
  });
  test('In the Opportunity Date section, modify the End Date, then click the save option.', async () => {
    await opportunityGeneralControlsPage.editOpportunityDates(
      opportunityGeneralControlsPage.locators.endDatePicker,
      opportunityGeneralControlsPage.locators.endDateLabel
    );
    await expect(opportunityGeneralControlsPage.locators.opportunityDateSaveButton).toBeDisabled();
  });
});
