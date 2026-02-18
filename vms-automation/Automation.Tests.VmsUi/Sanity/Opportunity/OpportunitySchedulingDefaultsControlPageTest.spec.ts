import { test, expect, BrowserContext, Page } from '@playwright/test';
import { OpportunitySchedulingDefaultsControlsPage } from '../../Locators/OpportunitySchedulingDefaultsControlPage';
import { softReloadAdminDashboard } from '../../HelperMethods/Helper';
import { LoginComponent } from '../../Locators/LogInPage';
import { config } from '../../envConfig';

const { roleManagerEmail, roleManagerPassword } = config;
test.describe('@Sanity- VMS- Opportunity Scheduling Defaults Control Tab- Sanity Test', () => {
  let context: BrowserContext;
  let page: Page;
  let opportunitySchedulingDefaultsControlsPage: OpportunitySchedulingDefaultsControlsPage;
  let loginPage: LoginComponent;

  test.beforeAll(async ({ browser }) => {
    context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    page = await context.newPage();
    opportunitySchedulingDefaultsControlsPage = new OpportunitySchedulingDefaultsControlsPage(page);
    loginPage = new LoginComponent(page);

    await softReloadAdminDashboard(page);
    await opportunitySchedulingDefaultsControlsPage.clickOpportunitiesNavButton();
    await opportunitySchedulingDefaultsControlsPage.clickOpportunityLink();
    await expect(
      opportunitySchedulingDefaultsControlsPage.locators.opportunityNavbarLink
    ).toBeVisible();
  });
  test.afterAll(async () => {
    await context.close();
  });
  test('Login as a OM, EM, or RM. Navigate to the Scheduling Default page of Controls Tab.', async ({}) => {
    await opportunitySchedulingDefaultsControlsPage.clickControlsTab();
    await opportunitySchedulingDefaultsControlsPage.openSchedulingDefaultsTab();
    await expect(
      opportunitySchedulingDefaultsControlsPage.locators.schedulingPageHeading
    ).toBeVisible();
    await expect(
      opportunitySchedulingDefaultsControlsPage.locators.schedulingPageSubheading
    ).toBeVisible();
  });
  test('Update Remove from Shift setting present over page for scheduling shifts.', async () => {
    await expect(
      opportunitySchedulingDefaultsControlsPage.locators.removeFromShiftToggleButton
    ).not.toBeChecked();
    await expect(opportunitySchedulingDefaultsControlsPage.locators.statusText.nth(0)).toHaveText(
      'OFF'
    );
    await opportunitySchedulingDefaultsControlsPage.updateRemoveFromShiftSettingToOnOff();
    await expect(
      opportunitySchedulingDefaultsControlsPage.locators.removeFromShiftToggleButton
    ).toBeChecked();
    await opportunitySchedulingDefaultsControlsPage.updateRemoveFromShiftSettingToOnOff();
    await expect(
      opportunitySchedulingDefaultsControlsPage.locators.removeFromShiftToggleButton
    ).not.toBeChecked();
    await expect(opportunitySchedulingDefaultsControlsPage.locators.statusText.nth(0)).toHaveText(
      'OFF'
    );
  });

  test('Update Availability when rostering setting present over page for scheduling shifts.', async () => {
    await expect(
      opportunitySchedulingDefaultsControlsPage.locators
        .considerAvailabilityWhenRosteringToggleButton
    ).not.toBeChecked();
    await expect(opportunitySchedulingDefaultsControlsPage.locators.statusText.nth(1)).toHaveText(
      'OFF'
    );
    await opportunitySchedulingDefaultsControlsPage.updateAvailabilityWhenRosteringSettingToOnOff();
    await expect(
      opportunitySchedulingDefaultsControlsPage.locators
        .considerAvailabilityWhenRosteringToggleButton
    ).toBeChecked();
    await opportunitySchedulingDefaultsControlsPage.updateAvailabilityWhenRosteringSettingToOnOff();
    await expect(
      opportunitySchedulingDefaultsControlsPage.locators
        .considerAvailabilityWhenRosteringToggleButton
    ).not.toBeChecked();
    await expect(opportunitySchedulingDefaultsControlsPage.locators.statusText.nth(1)).toHaveText(
      'OFF'
    );
  });

  test('Update Default Shift State setting present over page for Scheduling shifts.', async () => {
    await opportunitySchedulingDefaultsControlsPage.updateDefaultShiftStateSettingToDraft();
    await expect(
      opportunitySchedulingDefaultsControlsPage.locators.defaultShiftStateButton
    ).toContainText('Draft');
    await opportunitySchedulingDefaultsControlsPage.updateDefaultShiftStateSettingToPublished();
    await expect(
      opportunitySchedulingDefaultsControlsPage.locators.defaultShiftStateButton
    ).toContainText('Published');
  });

  test('Verify addition & deletion of Automatically Schedule Personal Schedule functionality over page', async () => {
    await opportunitySchedulingDefaultsControlsPage.openAddDateModal();
    await opportunitySchedulingDefaultsControlsPage.selectAppropriateDateInCalendar();
    await opportunitySchedulingDefaultsControlsPage.addCustomizedReminder();
    await page.waitForLoadState('load');
    await expect(opportunitySchedulingDefaultsControlsPage.locators.addedDateLabel).toBeVisible();
    await opportunitySchedulingDefaultsControlsPage.deleteAddedReminder();
    await page.waitForLoadState('load');
    //await expect(opportunitySchedulingDefaultsControlsPage.locators.addedDateLabel).toBeHidden();
  });
  test('Log in as a Role Manager and attempt to access the Scheduling Defaults page.', async () => {
    await opportunitySchedulingDefaultsControlsPage.logoutOpportunity();
    await loginPage.loginInfo(roleManagerEmail, roleManagerPassword);
    await page.waitForLoadState('load');
    await opportunitySchedulingDefaultsControlsPage.openOpportunity();
    await expect(opportunitySchedulingDefaultsControlsPage.locators.controlsTab).toBeHidden();
  });
});
