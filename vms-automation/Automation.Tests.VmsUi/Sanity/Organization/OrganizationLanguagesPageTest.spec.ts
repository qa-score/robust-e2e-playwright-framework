import { expect, test, BrowserContext, Page } from '@playwright/test';
import { OrganizationLanguagesComponent } from '../../Locators/OrganizationLanguagesPage';
import { softReloadAdminDashboard } from '../../HelperMethods/Helper';

test.describe("@Sanity - VMS- 'Organization Languages tab' - Sanity Test", () => {
  let context: BrowserContext;
  let page: Page;
  let organizationLanguagePage: OrganizationLanguagesComponent;
  let addedLanguageString = '';

  test.beforeAll(async ({ browser }) => {
    context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    page = await context.newPage();
    organizationLanguagePage = new OrganizationLanguagesComponent(page);
    await softReloadAdminDashboard(page);
  });

  test.afterAll(async () => {
    await context.close();
  });

  test('Login as Organization Manager and verify navigation to languages tab', async () => {
    await organizationLanguagePage.switchOrgTo1();
    await organizationLanguagePage.navigateToLanguageTab();
    await expect(organizationLanguagePage.locators.languageTabNavbarLink).toBeVisible();
    await expect(organizationLanguagePage.locators.languageTabPageHeading).toBeVisible();
  });
  test('Click ‘Add Language’ at the top of the page. Select one or more languages and click ‘Apply’.', async () => {
    await organizationLanguagePage.addNewLanguage();
    await expect(organizationLanguagePage.locators.addedLanguageName).toBeVisible();
  });
  test('Fill in the fields for different language strings. Click ‘Save Changes’.', async () => {
    const { languageStringGenerated } = await organizationLanguagePage.fillingLanguageStrings();
    addedLanguageString = languageStringGenerated;
    await organizationLanguagePage.saveChanges();
    await expect(organizationLanguagePage.locators.languageFirstLabelAttribute).toHaveValue(
      languageStringGenerated
    );
  });
  test.skip('Fill in a few more fields for the language strings. Click ‘Cancel All Changes’.', async () => {
    await organizationLanguagePage.fillingLanguageStrings();
    await organizationLanguagePage.cancelChanges();
    await expect(organizationLanguagePage.locators.cancelChangeButton).toBeDisabled();
  });
  test('Use the search bar to search within the chart.', async () => {
    await organizationLanguagePage.searchLanguageString(addedLanguageString);
    await expect(organizationLanguagePage.locators.languageStringArea).toBeVisible();
    await organizationLanguagePage.clearSearchResults();
  });
  test('Delete added language', async () => {
    await organizationLanguagePage.clearLanguageString();
    await expect(organizationLanguagePage.locators.addedLanguageName).toBeVisible();
    await organizationLanguagePage.switchOrgTo2();
  });
});
