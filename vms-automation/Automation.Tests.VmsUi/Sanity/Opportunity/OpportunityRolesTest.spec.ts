import { expect, test, BrowserContext, Page } from '@playwright/test';
import { OpportunityRolesComponent } from '../../Locators/OpportunityRolesPage';
import { softReloadAdminDashboard } from '../../HelperMethods/Helper';

test.describe('@Sanity - VMS- Opportunity Roles Tab- Sanity Test', () => {
  let context: BrowserContext;
  let page: Page;
  let opportunityRolesPage: OpportunityRolesComponent;

  test.beforeAll(async ({ browser }) => {
    context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    page = await context.newPage();
    opportunityRolesPage = new OpportunityRolesComponent(page);
    // await page.goto(admin_homeUrl);
    // await expect(opportunityRolesPage.locators.homeIcon).toBeVisible();

    await softReloadAdminDashboard(page);
    await opportunityRolesPage.clickOpportunitiesNavButton();
    await opportunityRolesPage.clickOpportunityLink();
    await opportunityRolesPage.clickRolesQualificationsIcon();
  });

  test.afterAll(async () => {
    await context.close();
  });

  test('Verify navigation to the Roles Tab.', async () => {
    await expect(opportunityRolesPage.locators.rolesQualificationsPageHeading).toBeVisible();
  });

  test('Verify Add Role functionality.', async () => {
    await opportunityRolesPage.clickAddRolesButton();
    await expect(opportunityRolesPage.locators.createNewRoleModalHeading).toBeVisible();
    const { roleNameGenerated } = await opportunityRolesPage.createNewRole();
    await expect(opportunityRolesPage.locators.addedRoleField).toContainText(roleNameGenerated);
  });

  test('Verify Edit Role functionality', async () => {
    await opportunityRolesPage.openAddedRole();
    await expect(opportunityRolesPage.locators.roleNameHeading).toBeVisible();
    await opportunityRolesPage.clickTakeActionsButton();
    const { roleDescriptionAdded } = await opportunityRolesPage.editRoleDetails();
    await expect(opportunityRolesPage.locators.roleDescriptionDisplayField).toContainText(
      roleDescriptionAdded
    );
  });

  test('Verify Edit Staff functionality', async () => {
    await opportunityRolesPage.openAddedRole();
    await expect(opportunityRolesPage.locators.roleNameHeading).toBeVisible();
    await opportunityRolesPage.clickTakeActionsButton();
    const { selectedVolunteer } = await opportunityRolesPage.editVolunteers();
    const displayedVolunteerName =
      await opportunityRolesPage.locators.addedVolunteerDisplayField.textContent();
    expect(displayedVolunteerName?.replace(/\s+/g, ' ').trim()).toContain(selectedVolunteer);

    await opportunityRolesPage.clickTakeActionsButton();
    await opportunityRolesPage.editRoleManager();
  });

  test('Verify Read only role manager is unable to edit/delete role details', async () => {
    await opportunityRolesPage.clickTakeActionsButton();
    await expect(opportunityRolesPage.locators.editRoleManagerButton).toBeVisible();
    await opportunityRolesPage.addReadOnlyManager();
  });

  test('Verify Add new Qualification in Role functionality', async () => {
    await opportunityRolesPage.openAddedRole();
    await expect(opportunityRolesPage.locators.roleNameHeading).toBeVisible();
    await opportunityRolesPage.clickTakeActionsButton();
    await opportunityRolesPage.openCreateQualificationModal();
    await expect(opportunityRolesPage.locators.createNewQualificationModalHeading).toBeVisible();
    const { addedQualification } = await opportunityRolesPage.addQualificationInRole();
    await opportunityRolesPage.openQualificationsTab();
    await expect(opportunityRolesPage.locators.addedQualificationField).toContainText(
      addedQualification
    );
    await opportunityRolesPage.clickTakeActionsButtonForQualification();
    await opportunityRolesPage.deleteAddedQualification();
  });

  test('Verify Delete Role functionality', async () => {
    await opportunityRolesPage.clickRolesQualificationsIcon();
    await opportunityRolesPage.openAddedRole();
    await expect(opportunityRolesPage.locators.roleNameHeading).toBeVisible();
    await opportunityRolesPage.clickTakeActionsButton();
    await opportunityRolesPage.deleteRole();
    await expect(opportunityRolesPage.locators.addedRoleField).toBeHidden();
  });
});
