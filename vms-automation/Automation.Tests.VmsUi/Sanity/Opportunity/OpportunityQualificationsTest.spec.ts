import { expect, test, BrowserContext, Page } from '@playwright/test';
import { OpportunityQualificationsComponent } from '../../Locators/OpportunityQualificationsPage';
import { softReloadAdminDashboard } from '../../HelperMethods/Helper';

test.describe('@Sanity - VMS- Opportunity Qualifications Tab- Sanity Test', () => {
  let context: BrowserContext;
  let page: Page;
  let opportunityQualificationsPage: OpportunityQualificationsComponent;

  test.beforeAll(async ({ browser }) => {
    context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    page = await context.newPage();
    opportunityQualificationsPage = new OpportunityQualificationsComponent(page);
    // await page.goto(admin_homeUrl);
    // await expect(opportunityQualificationsPage.locators.homeIcon).toBeVisible();

    await softReloadAdminDashboard(page);
    await opportunityQualificationsPage.clickOpportunitiesNavButton();
    await opportunityQualificationsPage.clickOpportunityLink();
    await opportunityQualificationsPage.clickRolesQualificationsIcon();
  });
  test.afterAll(async () => {
    await context.close();
  });

  test('Verify navigation to the Qualifications Tab.', async () => {
    await expect(
      opportunityQualificationsPage.locators.rolesQualificationsPageHeading
    ).toBeVisible();
  });

  test('Verify add new Qualification functionality', async () => {
    await opportunityQualificationsPage.openQualificationsTab();

    await opportunityQualificationsPage.openAddNewQualificationModal();
    const { qualificationNameGenerated } = await opportunityQualificationsPage.addQualification();
    await expect(opportunityQualificationsPage.locators.addedQualificationField).toContainText(
      qualificationNameGenerated
    );
  });

  test("Verify qualification's Edit Details functionality", async () => {
    await opportunityQualificationsPage.openQualificationsTab();
    await expect(opportunityQualificationsPage.locators.addQualificationButton).toBeVisible();
    await opportunityQualificationsPage.clickQualificationTakeActionButton();
    const { qualificationDescriptionAdded } =
      await opportunityQualificationsPage.editQualificationDetails();
    await expect(
      opportunityQualificationsPage.locators.qualificationDescriptionDisplayField
    ).toContainText(qualificationDescriptionAdded);
  });

  test("Verify qualification's Edit Staff Details", async () => {
    await opportunityQualificationsPage.openQualificationsTab();
    await expect(opportunityQualificationsPage.locators.addQualificationButton).toBeVisible();
    await opportunityQualificationsPage.clickQualificationTakeActionButton();
    await opportunityQualificationsPage.editQualificationStaffDetails();
    await expect(
      opportunityQualificationsPage.locators.qualificationVolunteerDisplayField
    ).toBeVisible();
  });

  test('Verify Add new Role in Qualification functionality', async () => {
    await opportunityQualificationsPage.openQualificationsTab();
    await expect(opportunityQualificationsPage.locators.addQualificationButton).toBeVisible();
    await opportunityQualificationsPage.clickQualificationTakeActionButton();
    const { roleAddedInQualification } =
      await opportunityQualificationsPage.createNewRoleInQualification();
    await expect(opportunityQualificationsPage.locators.addedRoleDisplayField).toContainText(
      roleAddedInQualification
    );
  });

  test("Verify Qualification's delete functionality", async () => {
    await opportunityQualificationsPage.openQualificationsTab();
    await expect(opportunityQualificationsPage.locators.addQualificationButton).toBeVisible();
    await opportunityQualificationsPage.clickQualificationTakeActionButton();
    await opportunityQualificationsPage.deleteQualification();
    await expect(opportunityQualificationsPage.locators.qualificationDisplayField).toBeHidden();

    await opportunityQualificationsPage.openRolesTab();
    await opportunityQualificationsPage.openAddedRole();
    await opportunityQualificationsPage.clickTakeActionsButton();
    await opportunityQualificationsPage.deleteRole();
  });
});
