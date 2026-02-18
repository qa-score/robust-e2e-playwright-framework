import { expect, test, BrowserContext, Page } from '@playwright/test';
import { AvailabilityComponent } from '../../Locators/AvailabilityPage';
import { config } from '../../envConfig';

const { adminUrl, emailVolunteer, passwordVolunteer } = config;
test.describe("@Sanity - VMS- 'My Availability' Page- Sanity Test", () => {
  let context: BrowserContext;
  let page: Page;
  let availabilityPage: AvailabilityComponent;

  test.beforeAll(async ({ browser }) => {
    context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    page = await context.newPage();

    availabilityPage = new AvailabilityComponent(page);
    await page.goto(adminUrl, { waitUntil: 'domcontentloaded' });
    await availabilityPage.switchToVolunteerView(emailVolunteer, passwordVolunteer);
  });

  test.afterAll(async () => {
    await context.close();
  });

  test('Navigate to the My Availability tab at the top of the page.', async ({}) => {
    await availabilityPage.clickingOnMyAvailabilityMenuItem();
    const currentUrl = page.url();
    expect(currentUrl).toContain('main-myavailability');
  });
  test('Set an availability for everyday entire week and click on save changes button', async () => {
    await availabilityPage.clickingOnMyAvailabilityMenuItem();
    await availabilityPage.clickingOnAllDaySlab();
    await availabilityPage.clickingOnSaveButton();
    const count = await availabilityPage.locators.allDayGreenCells.count();
    expect(count).toBeGreaterThan(0);
    await availabilityPage.clickingOnUncheckAllDaySlab();
    await availabilityPage.clickingOnSaveButton();
  });
  test('Set unavailability for everyday entire week and click on save changes button', async () => {
    await availabilityPage.clickingOnMyAvailabilityMenuItem();
    await availabilityPage.clickingOnAllDaySlab();
    await availabilityPage.clickingOnSaveButton();
    const count = await availabilityPage.locators.allDayGreenCells.count();
    expect(count).toBeGreaterThan(0);
    await availabilityPage.clickingOnUncheckAllDaySlab();
    await availabilityPage.clickingOnSaveButton();
  });
  test('Set availability for partial days and click on save changes', async () => {
    await availabilityPage.clickingOnMyAvailabilityMenuItem();
    await availabilityPage.clickingOnPartialDaysSlab();
    await availabilityPage.clickingOnSaveButton();
    const count = await availabilityPage.locators.allDayGreenCells.count();
    expect(count).toBe(0);
    await availabilityPage.clickingOnUncheckAllDaySlab();
    await availabilityPage.clickingOnSaveButton();
  });
  test('Add in a few special exception dates and click on Save Changes.', async () => {
    await availabilityPage.clickingOnMyAvailabilityMenuItem();
    await availabilityPage.clickingOnExceptionalDateButtonAndSettingUp();
    await expect(availabilityPage.locators.addDateButton).toBeVisible();
  });
});
