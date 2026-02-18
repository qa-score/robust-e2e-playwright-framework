import { test, expect, BrowserContext, Page } from '@playwright/test';
import { OrganizationVolunteerProfileComponent } from '../../Locators/OrganizationVolunteerProfilePage';
import { softReloadAdminDashboard } from '../../HelperMethods/Helper';

test.describe("@Sanity - VMS- 'Organization Manager Volunteer Profile' Page- Sanity Test", () => {
  let context: BrowserContext;
  let page: Page;
  let organizationVolunteerProfilePage: OrganizationVolunteerProfileComponent;

  test.beforeAll(async ({ browser }) => {
    context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    page = await context.newPage();
    organizationVolunteerProfilePage = new OrganizationVolunteerProfileComponent(page);

    // await page.goto(admin_homeUrl);
    // await expect(organizationVolunteerProfilePage.locators.homeIcon).toBeVisible();

    await softReloadAdminDashboard(page);

    await organizationVolunteerProfilePage.navigateToOrganizationVolunteerProfile();
  });

  test.afterAll(async () => {
    await context.close();
  });

  test('Login as organization manager and navigate to volunteer tab and view volunteer list', async () => {
    //await organizationVolunteerProfilePage.navigateToOrganizationVolunteerProfile();
    await expect(
      organizationVolunteerProfilePage.locators.volunteerPageSummaryButton
    ).toBeVisible();
  });

  test('Click on each tab on the left side', async () => {
    //await organizationVolunteerProfilePage.navigateToOrganizationVolunteerProfile();
    await expect(
      organizationVolunteerProfilePage.locators.volunteerPageSummaryButton
    ).toBeVisible();
    await organizationVolunteerProfilePage.clickOnEachTabOnLeftSide();
  });

  test('Edit Profile Details', async () => {
    //await organizationVolunteerProfilePage.navigateToOrganizationVolunteerProfile();
    await expect(
      organizationVolunteerProfilePage.locators.volunteerPageSummaryButton
    ).toBeVisible();
    await organizationVolunteerProfilePage.volunteerProfileEdit();
  });

  test('Click the Send Message button on the bottom left side of the popup. Fill in the message details and click send', async () => {
    //await organizationVolunteerProfilePage.navigateToOrganizationVolunteerProfile();
    await expect(
      organizationVolunteerProfilePage.locators.volunteerPageSummaryButton
    ).toBeVisible();
    await organizationVolunteerProfilePage.sendMessageVolunteerProfile();
    await organizationVolunteerProfilePage.switchOrg();
  });
});
