import { expect, test, BrowserContext, Page } from '@playwright/test';
import { HoursComponent } from '../../Locators/HoursPage';
import { config } from '../../envConfig';

const { adminUrl, emailVolunteer, passwordVolunteer } = config;
test.describe('@Sanity - VMS- Verify general functionality of the My hours page', () => {
  let context: BrowserContext;
  let page: Page;
  let hoursPage: HoursComponent;

  test.beforeAll(async ({ browser }) => {
    context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    page = await context.newPage();
    hoursPage = new HoursComponent(page);

    await page.goto(adminUrl, { waitUntil: 'domcontentloaded' });
    await hoursPage.switchToVolunteerView(emailVolunteer, passwordVolunteer);

    // await softReloadAdminDashboard(page);
    // await navigateToAdmin(page);
    // await page.waitForURL('**/#/home', { timeout: 60_000 });
    await hoursPage.navigatetoMyhours();
  });

  test.afterAll(async () => {
    await context.close();
  });

  test('Login and Navigate to my hours page as any user', async ({}) => {
    //await hoursPage.navigatetoMyhours();
    const currentUrl = page.url();
    expect(currentUrl).toContain('service-time-tracking');
  });

  test('Download the filtered hours report', async () => {
    //await hoursPage.navigatetoMyhours();
    const { fileName } = await hoursPage.downloadReport();
    expect(fileName).toBe('volunteerHoursSummary.csv');
  });

  test('Click add worked hours and fill the details', async () => {
    //await hoursPage.navigatetoMyhours();
    const { hoursAdded, minutesAdded } = await hoursPage.addWorkedhours();
    expect(await hoursPage.locators.addedHours.textContent()).toContain(
      `${hoursAdded}hr ${minutesAdded}m`
    );
  });
});
