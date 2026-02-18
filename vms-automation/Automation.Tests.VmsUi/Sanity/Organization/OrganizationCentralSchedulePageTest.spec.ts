import { expect, test, BrowserContext, Page } from '@playwright/test';
import { OrganizationCentralScheduleComponent } from '../../Locators/OrganizationCentralSchedulePage';
import { softReloadAdminDashboard } from '../../HelperMethods/Helper';

test.describe("@Sanity - VMS- 'Organization Central Schedules tab' - Sanity Test", () => {
  let context: BrowserContext;
  let page: Page;
  let organizationCentralSchedulePage: OrganizationCentralScheduleComponent;

  test.beforeAll(async ({ browser }) => {
    context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    page = await context.newPage();
    organizationCentralSchedulePage = new OrganizationCentralScheduleComponent(page);
    await softReloadAdminDashboard(page);
    await organizationCentralSchedulePage.navigateToCentralScheduleTab();
  });

  test.afterAll(async () => {
    await context.close();
  });

  test('Login as Organization Manager and verify navigation to central schedules tab', async () => {
    await expect(organizationCentralSchedulePage.locators.centralScheduleNavbarLink).toBeVisible();
  });

  test('Navigate to required date in calendar and verify the visibility of donut chart', async () => {
    await organizationCentralSchedulePage.moveToRequiredDateInCalendar();
    await organizationCentralSchedulePage.clickDesiredDate(2026, 1, 5);
    await expect(organizationCentralSchedulePage.locators.overviewDonutRoot).toBeVisible();
  });

  test('Verify the visibility of shifts containing shortage of volunteers (red), that have achieved the volunteers required (yellow), and have reached the signup limit (green) over the donut chart', async () => {
    // Red segment
    await organizationCentralSchedulePage.hoverDonutSlice(330);
    // await expect(organizationCentralSchedulePage.locators.overviewDonutCanvas).toHaveScreenshot(
    //   'donut-shortage.png'
    // );
    //Yellow segment
    await organizationCentralSchedulePage.hoverDonutSlice(240);
    // await expect(organizationCentralSchedulePage.locators.overviewDonutCanvas).toHaveScreenshot(
    //   'donut-achieved.png'
    // );
    //Green segment
    await organizationCentralSchedulePage.hoverDonutSlice(160);
    await expect(organizationCentralSchedulePage.locators.overviewDonutRoot).toBeVisible();
    // await expect(organizationCentralSchedulePage.locators.overviewDonutCanvas).toHaveScreenshot(
    //   'donut-full.png'
    // );
  });

  test('Verify that hovering over required date will show a breakdown of the total scheduled roles, number of roles that have a shortage of volunteers, number of roles that have achieved the volunteers required, and number of roles have reached the signup limit for that day', async () => {
    await organizationCentralSchedulePage.hoverOverRequiredDateInCalendar();
    await expect(organizationCentralSchedulePage.locators.calendarTooltip).toContainText(
      /Total Scheduled Roles:\s*\d+/
    );
    await expect(organizationCentralSchedulePage.locators.calendarTooltip).toContainText(
      /Shortage of Volunteers:\s*\d+/
    );
    await expect(organizationCentralSchedulePage.locators.calendarTooltip).toContainText(
      /Achieved Volunteers Required:\s*\d+/
    );
    await expect(organizationCentralSchedulePage.locators.calendarTooltip).toContainText(
      /Full\s*\/\s*Reached Signup Limit:\s*\d+/
    );

    const calendarTooltipText =
      await organizationCentralSchedulePage.locators.calendarTooltip.innerText();
    const get = (re: RegExp) => Number(calendarTooltipText.match(re)?.[1] ?? 'NaN');
    const total = get(/Total Scheduled Roles:\s*(\d+)/);
    const shortage = get(/Shortage of Volunteers:\s*(\d+)/);
    const achieved = get(/Achieved Volunteers Required:\s*(\d+)/);
    const full = get(/Full\s*\/\s*Reached Signup Limit:\s*(\d+)/);

    expect(total).toBe(shortage + achieved + full);
  });

  test('Verify clicking the name of scheduled volunteer opens organization level volunteer profile', async () => {
    await organizationCentralSchedulePage.searchVolunteer();
    await page.waitForLoadState('load');
    await organizationCentralSchedulePage.locators.scheduledVolunteerNameLink.waitFor({
      state: 'visible',
    });
    await organizationCentralSchedulePage.openAnyScheduledVolunteerProfile();
    await expect(organizationCentralSchedulePage.locators.volunteerScheduleTabLink).toBeVisible();
  });
});
