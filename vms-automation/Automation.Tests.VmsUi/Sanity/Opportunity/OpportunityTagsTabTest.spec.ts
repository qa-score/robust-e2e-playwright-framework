import { expect, test, BrowserContext, Page } from '@playwright/test';
import { OpportunityTagsComponent } from '../../Locators/OpportunityTagsPage';
import { softReloadAdminDashboard } from '../../HelperMethods/Helper';

test.describe('@Sanity - VMS- Opportunity Tags Tab- Sanity Test', () => {
  let context: BrowserContext;
  let page: Page;
  let opportunitytagsPage: OpportunityTagsComponent;

  test.beforeAll(async ({ browser }) => {
    context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    page = await context.newPage();
    opportunitytagsPage = new OpportunityTagsComponent(page);

    await softReloadAdminDashboard(page);
    await opportunitytagsPage.clickOpportunitiesNavButton();
    await opportunitytagsPage.clickOpportunityLink();
    await opportunitytagsPage.clickTagsIcon();
    await expect(opportunitytagsPage.locators.tagsPageHeading).toBeVisible();
  });
  test.afterAll(async () => {
    await context.close();
  });

  test('Verify Import a category functionality.', async () => {
    await opportunitytagsPage.clickImportFromCSVButton();
    await opportunitytagsPage.uploadCSVFile();
    await opportunitytagsPage.clickUploadButton();
    await expect(opportunitytagsPage.locators.secondCategoryLinkInTable).toBeVisible();
    await opportunitytagsPage.deleteTag();
    // await expect(opportunitytagsPage.locators.secondCategoryLinkInTable).toBeHidden();
  });

  test('Verify Export a category functionality.', async () => {
    const { fileName } = await opportunitytagsPage.exportTagsToCSV();
    expect(fileName).toBe('tags.csv');
  });

  test('Verify create and edit a category functionality.', async () => {
    await opportunitytagsPage.openAddNewCategoryModal();
    await opportunitytagsPage.addNewCategory();
    await expect(opportunitytagsPage.locators.secondCategoryLinkInTable).toHaveText(
      'Test Category'
    );
    await opportunitytagsPage.editNewAddedCategory();
    await opportunitytagsPage.editCategoryTag();
    await expect(opportunitytagsPage.locators.secondRowSecondCol).toHaveText('2');
  });
  test('Verify search category functionality', async () => {
    await opportunitytagsPage.searchTag();
    await expect(opportunitytagsPage.locators.filterText).toBeVisible();
    await opportunitytagsPage.resetSearchResults();
    await opportunitytagsPage.deleteTag();
  });
});
