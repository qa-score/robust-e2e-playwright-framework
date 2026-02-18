import { test, expect, BrowserContext, Page } from '@playwright/test';
import { OrganizationTagsComponent } from '../../Locators/OrganizationTagsPage';
import { softReloadAdminDashboard } from '../../HelperMethods/Helper';

test.describe('@Sanity - VMS - Organization Tags Tab', () => {
  let context: BrowserContext;
  let page: Page;
  let organizationTagsPage: OrganizationTagsComponent;

  test.beforeAll(async ({ browser }) => {
    context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    page = await context.newPage();
    organizationTagsPage = new OrganizationTagsComponent(page);

    await softReloadAdminDashboard(page);

    await organizationTagsPage.navigateToOrganizationTagsTab();
    await expect(organizationTagsPage.locators.tagsTabNavbarLink).toBeVisible();
  });

  test.afterAll(async () => {
    await context.close();
  });

  test('Verify Import a category functionality.', async () => {
    await organizationTagsPage.clickImportFromCSVButton();
    await organizationTagsPage.uploadCSVFile();
    await organizationTagsPage.clickUploadButton();
    await expect(organizationTagsPage.locators.secondCategoryLinkInTable).toBeVisible();
    await organizationTagsPage.deleteTag();
    await expect(organizationTagsPage.locators.secondCategoryLinkInTable).toBeHidden();
  });

  test('Verify Export a category functionality.', async () => {
    const { fileName } = await organizationTagsPage.exportTagsToCSV();
    expect(fileName).toBe('tags.csv');
  });

  test('Verify create and edit a category functionality.', async () => {
    await organizationTagsPage.openAddNewCategoryModal();
    await organizationTagsPage.addNewCategory();
    await expect(organizationTagsPage.locators.secondCategoryLinkInTable).toHaveText(
      'Test Category'
    );
    await organizationTagsPage.editNewAddedCategory();
    await organizationTagsPage.editCategoryTag();
    await expect(organizationTagsPage.locators.secondRowSecondCol).toHaveText('2');
  });

  test('Verify search category functionality', async () => {
    await organizationTagsPage.searchTag();
    await expect(organizationTagsPage.locators.filterText).toBeVisible();
    await organizationTagsPage.resetSearchResults();
    await organizationTagsPage.deleteTag();
  });
});
