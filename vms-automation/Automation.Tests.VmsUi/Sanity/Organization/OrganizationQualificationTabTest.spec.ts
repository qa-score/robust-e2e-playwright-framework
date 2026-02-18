import { test, expect, BrowserContext, Page } from '@playwright/test';
import { OrganizationQualificationComponent } from '../../Locators/OrganizationQualificationPage';
import { softReloadAdminDashboard } from '../../HelperMethods/Helper';

test.describe("@Sanity - VMS- 'Organization Qualification' Page- Sanity Test", () => {
  let context: BrowserContext;
  let page: Page;
  let organizationQualificationPage: OrganizationQualificationComponent;

  test.beforeAll(async ({ browser }) => {
    context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    page = await context.newPage();
    organizationQualificationPage = new OrganizationQualificationComponent(page);

    await softReloadAdminDashboard(page);

    await organizationQualificationPage.navigateToOrganizationQualificationTab();
    await expect(organizationQualificationPage.locators.qualificationTabNavbarLink).toBeVisible();
  });

  test.afterAll(async () => {
    await context.close();
  });

  test('Create new qualification. Use the search bar to search for a specific qualification.', async () => {
    await organizationQualificationPage.openCreateNewQualification();
    const { qualificationNameGenerated } =
      await organizationQualificationPage.createNewQualification();
    await expect(organizationQualificationPage.locators.firstOrgQualificationColumn).toBeVisible();
    await organizationQualificationPage.searchAddedQualification(qualificationNameGenerated);
    await expect(organizationQualificationPage.locators.firstOrgQualificationColumn).toHaveText(
      qualificationNameGenerated
    );
  });

  test('Use the Actions button to edit the qualification. Make several changes to the details then Save.', async () => {
    await organizationQualificationPage.hoverAddedQualificationRecord();
    await organizationQualificationPage.openEditQualificationModal();
    const { privateSettingLabelsText } =
      await organizationQualificationPage.editQualificationSetting();
    await expect(organizationQualificationPage.locators.qualificationTableSettingColumn).toHaveText(
      privateSettingLabelsText
    );
  });

  test('Use the Actions button on the qualifications to delete it.', async () => {
    await organizationQualificationPage.hoverAddedQualificationRecord();
    await organizationQualificationPage.openDeleteQualificationModal();
    await organizationQualificationPage.deleteQualification();
    await expect(organizationQualificationPage.locators.firstOrgQualificationColumn).toBeHidden();
    await organizationQualificationPage.resetSearchResults();
  });
});
