import { test, expect, BrowserContext, Page } from '@playwright/test';
import { OpportunitySchedulePage } from '../../Locators/OpportunitySchedulePage';
import { softReloadAdminDashboard } from '../../HelperMethods/Helper';

test.describe('@Sanity- VMS- Opportunity Schedule Tab- Sanity Test', () => {
  let context: BrowserContext;
  let page: Page;
  let opportunitySchedulePage: OpportunitySchedulePage;
  test.beforeAll(async ({ browser }) => {
    context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    page = await context.newPage();
    opportunitySchedulePage = new OpportunitySchedulePage(page);
    // await page.goto(admin_homeUrl);
    // await expect(opportunitySchedulePage.locators.homeIcon).toBeVisible();
    await softReloadAdminDashboard(page);
  });
  test.afterAll(async () => {
    await context.close();
  });

  test('Login as a OM, EM, or RM. Navigate to the Schedule Tab.', async ({}) => {
    await opportunitySchedulePage.clickOpportunitiesNavButton();
    await opportunitySchedulePage.clickOpportunityLink();
    await expect(opportunitySchedulePage.locators.opportunityNavbarLink).toBeVisible();
    await opportunitySchedulePage.clickOpportunityScheduleButton().then(async () => {
      await expect(opportunitySchedulePage.locators.opportunityScheduleLink).toHaveText('Schedule');
    });
  });
  test('Create two new shifts. Fill out all details for the shift including: Shift Name, Date, Time, Roles, Venue and Location. Create one shift with a venue and location, and the other with no venue and no location', async ({}) => {
    await opportunitySchedulePage.createShift1().then(async (shift1Details) => {
      await expect(page.getByText(`${shift1Details.shiftHeading}`)).toHaveText(
        `${shift1Details.shiftHeading}`
      );
      await expect(page.getByText(`${shift1Details.venueTitle}`)).toHaveText(
        `${shift1Details.venueTitle}`
      );
    });
    await opportunitySchedulePage.createShift2().then(async (shift2Details) => {
      await expect(page.getByText(`${shift2Details.shift2Title}`)).toHaveText(
        `${shift2Details.shift2Title}`
      );
    });
    //await opportunitySchedulePage.deleteShifts();
  });
  test('Select the shifts, then using Roster Mode, add one or more volunteers to the shifts (including the waitlist).', async ({
    page,
  }) => {
    await opportunitySchedulePage
      .createShiftAddingVolunteers()
      .then(async (volunteersAddingShiftDetails) => {
        await page.waitForLoadState('domcontentloaded');
        const text = page.getByText(`${volunteersAddingShiftDetails.shiftAddingVolunteersTitle}`);
        expect(text).toBeDefined();
      });
    //await opportunitySchedulePage.deleteShifts();
  });
  test('Select a shift and send a shift confirmation to the scheduled volunteers (via the Shift popup> Scheduled Volunteers section or the bulk action> Send Schedule Confirmation Request.', async ({}) => {
    await expect(opportunitySchedulePage.locators.opportunityScheduleLink).toHaveText('Schedule');
    await opportunitySchedulePage.sendScheduleConfirmationRequest();
    //await opportunitySchedulePage.closeSendModal();
  });
  test.skip('In the list, check the checkbox for the copied shift. Select the Take Action option and delete the shift.', async ({}) => {
    await opportunitySchedulePage.clickOpportunitiesNavButton();
    await opportunitySchedulePage.clickOpportunityLink();
    await expect(opportunitySchedulePage.locators.opportunityNavbarLink).toBeVisible();
    await opportunitySchedulePage.clickOpportunityScheduleButton().then(async () => {
      await expect(opportunitySchedulePage.locators.opportunityScheduleLink).toHaveText('Schedule');
    });
    await opportunitySchedulePage.deleteShifts();
  });
});
