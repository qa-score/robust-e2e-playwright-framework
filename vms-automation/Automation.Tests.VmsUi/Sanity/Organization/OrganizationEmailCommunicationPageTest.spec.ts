import { expect, test, request as playwrightRequest, BrowserContext, Page } from '@playwright/test';
import { config } from '../../envConfig';
import { OrganizationEmailCommunicationPage } from '../../Locators/OrganizationEmailCommunicationPage';
import { sentHistoryResponse } from '../../APIsInterface/APIInformationObjects';
import { softReloadAdminDashboard } from '../../HelperMethods/Helper';

const { adminUrl } = config;
test.describe('@Sanity - VMS- Organization Email Communication Page - Sanity Test', () => {
  let context: BrowserContext;
  let page: Page;
  let organizationEmailCommunicationPage: OrganizationEmailCommunicationPage;
  let organizationId: string;
  let emailSentHistoryPayload: sentHistoryResponse[];

  test.beforeAll(async ({ browser }) => {
    context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    page = await context.newPage();
    organizationEmailCommunicationPage = new OrganizationEmailCommunicationPage(page);
    // await page.goto(admin_homeUrl);
    // await expect(organizationEmailCommunicationPage.locators.homeIcon).toBeVisible();
    await softReloadAdminDashboard(page);

    await page.waitForURL(/\/account\/manage\/\d+/);
    const currentUrl = page.url();
    const orgIdMatch = currentUrl.match(/\/account\/manage\/(\d+)/);
    organizationId = orgIdMatch ? orgIdMatch[1] : '';

    await organizationEmailCommunicationPage.navigateToEmailCommunicationTab();
    const response = await page.request.get(
      `https://ui-testing.initlive.com/api/v1/organization/${organizationId}/sent_history`
    );
    emailSentHistoryPayload = await response.json();
  });

  test.afterAll(async () => {
    await context.close();
  });

  test('Verify navigation to Email Communication tab and all sent emails are listed', async () => {
    await expect(
      organizationEmailCommunicationPage.locators.emailCommunicationPageNavbarLink
    ).toHaveText('Sent History');
    const sampleKeys = Object.keys({} as sentHistoryResponse);
    const firstRecord = emailSentHistoryPayload[0];

    const recordKeys = Object.keys(firstRecord);
    sampleKeys.forEach((key) => {
      expect(recordKeys).toContain(key);
    });
  });

  test('Verify the search field functionality', async () => {
    await organizationEmailCommunicationPage.searchEmailFunctionality().then(async () => {
      await expect(organizationEmailCommunicationPage.locators.filterText).toBeVisible();
    });
    await organizationEmailCommunicationPage.locators.clearFiltersIcon.click();
  });

  test('Verify the Filter Opportunities functionality', async () => {
    await organizationEmailCommunicationPage.filterOpportunitiesFunctionality().then(async () => {
      await expect(organizationEmailCommunicationPage.locators.filterText).toBeVisible();
    });
    await organizationEmailCommunicationPage.locators.clearFiltersIcon.click();
  });

  test("Verify different individual tabs coming in selected email's details modal", async () => {
    await organizationEmailCommunicationPage.hoverFirstRowOfTable();
    await organizationEmailCommunicationPage.clickDetailsButtonOfEmailRecord();

    await organizationEmailCommunicationPage.verifyPreviewMessageTab().then(async () => {
      await expect(organizationEmailCommunicationPage.locators.previewMessageDiv).toBeVisible();
    });

    await organizationEmailCommunicationPage.clickDetailsTab().then(async () => {
      await expect(organizationEmailCommunicationPage.locators.detailsTabTable).toBeVisible();
    });

    await organizationEmailCommunicationPage.clickDeliveriesTab().then(async () => {
      await expect(organizationEmailCommunicationPage.locators.deliveriesTabTable).toBeVisible();
    });

    await organizationEmailCommunicationPage.clickBonusesTab().then(async () => {
      await expect(organizationEmailCommunicationPage.locators.bonusesTabTable).toBeVisible();
    });

    await organizationEmailCommunicationPage.locators.detailsTabDoneButton.click();
  });

  test('Verify the Manage Automations tab functionality', async () => {
    await organizationEmailCommunicationPage.openManageAutomationsTab();
    await organizationEmailCommunicationPage.clickCreateAutomationButton();
    await organizationEmailCommunicationPage.selectAutomationType();
    await organizationEmailCommunicationPage.selectTemplate();
    await organizationEmailCommunicationPage.selectRecipients();
    const { titleGenerated } = await organizationEmailCommunicationPage.fillAutomationTitleField();
    await organizationEmailCommunicationPage.saveAutomation().then(async () => {
      await expect(
        organizationEmailCommunicationPage.locators.rowLocatorByName(titleGenerated)
      ).toBeVisible();
    });

    await organizationEmailCommunicationPage.searchAutomation(titleGenerated).then(async () => {
      await organizationEmailCommunicationPage.changeAutomationStatus();
    });
    await organizationEmailCommunicationPage.deleteAutomation().then(async () => {
      await expect(
        organizationEmailCommunicationPage.locators.rowLocatorByName(titleGenerated)
      ).toBeHidden();
    });
  });

  test('Verify the Domain Authentication tab functionality', async ({}) => {
    await organizationEmailCommunicationPage.navigateToEmailConfigurationTab();
    await organizationEmailCommunicationPage.openAuthenticateDomainsTab();
    await organizationEmailCommunicationPage.clickAuthenticateNewDomainsButton();
    const { domainAdded } = await organizationEmailCommunicationPage.addNewDomain();
    const storageState = await page.context().storageState();
    const apiContext = await playwrightRequest.newContext({
      baseURL: adminUrl,
      storageState,
    });
    const response = await apiContext.get(
      `/api/v1/organization/${organizationId}/communication/validDomains`
    );
    expect(response.status()).toBe(200);

    const domains = await response.json();
    const domainNames = (domains as { domain_name: string }[]).map((d) => d.domain_name);
    expect(domainNames).toContain(domainAdded);

    await organizationEmailCommunicationPage.hoverDomainRecord();
    await organizationEmailCommunicationPage.clickActionsButton();
    await organizationEmailCommunicationPage.removeDomain().then(async () => {
      await expect(
        organizationEmailCommunicationPage.locators.domainsTableFirstRow
      ).not.toContainText(domainAdded);
    });
  });
});
