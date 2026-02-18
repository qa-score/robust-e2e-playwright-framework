import { expect, test, BrowserContext, Page } from '@playwright/test';
import { VolunteerShiftsComponent } from '../../Locators/VolunteerShiftsPage';
import { config } from '../../envConfig';

const { adminUrl, emailVolunteer, passwordVolunteer } = config;

test.describe('@Sanity - VMS- Verify general functionality of the My shifts page', () => {
  let context: BrowserContext;
  let page: Page;
  let volunteerShiftsPage: VolunteerShiftsComponent;

  test.beforeAll(async ({ browser }) => {
    context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    page = await context.newPage();
    volunteerShiftsPage = new VolunteerShiftsComponent(page);
    // await page.goto(admin_homeUrl);
    // await expect(volunteerShiftsPage.homeIcon).toBeVisible();

    await page.goto(adminUrl, { waitUntil: 'domcontentloaded' });
    await volunteerShiftsPage.switchToVolunteerView(emailVolunteer, passwordVolunteer);
    await volunteerShiftsPage.navigatetoMyshifts();
  });

  test.afterAll(async () => {
    await context.close();
  });

  test('Navigate to my shifts page as a volunteer', async ({}) => {
    const currentUrl = page.url();
    expect(currentUrl).toContain('main-myshifthistory');
  });

  test('Search,filter and change the view of my shifts', async () => {
    await volunteerShiftsPage.changeShifttype();
    await expect(volunteerShiftsPage.upcomingShiftoption).toBeVisible();
    await volunteerShiftsPage.myShiftssearch();
    //await volunteerShiftsPage.clearSearch();
  });
  test('Hover over shift and click the details button', async () => {
    await volunteerShiftsPage.changeShifttype();
    await expect(volunteerShiftsPage.upcomingShiftoption).toBeVisible();
    await volunteerShiftsPage.clickOndetails();
    await volunteerShiftsPage.closeModal();
  });

  test('Hover over shift and click the confirm or decline button', async () => {
    await volunteerShiftsPage.changeShifttype();
    await expect(volunteerShiftsPage.upcomingShiftoption).toBeVisible();
    await volunteerShiftsPage.clickOndetails();
    await volunteerShiftsPage.closeModal();
  });

  test('Hover over shift and click the trash icon', async () => {
    await volunteerShiftsPage.changeShifttype();
    await expect(volunteerShiftsPage.upcomingShiftoption).toBeVisible();
    await volunteerShiftsPage.removeFromShift();
  });

  test('Verify Email Myself this Schedule', async () => {
    await volunteerShiftsPage.changeShifttype();
    await expect(volunteerShiftsPage.upcomingShiftoption).toBeVisible();
    await volunteerShiftsPage.emailMyselfschedule();
  });
});
