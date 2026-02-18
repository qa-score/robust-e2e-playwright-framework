import { expect, test, request as playwrightRequest, BrowserContext, Page } from '@playwright/test';
import { config } from '../../envConfig';
import { OpportunityEmailCommunicationComponent } from '../../Locators/OpportunityEmailCommunicationPage';
import { sentHistoryResponse } from '../../APIsInterface/APIInformationObjects';
import { softReloadAdminDashboard } from '../../HelperMethods/Helper';

const { adminUrl } = config;
test.describe('@Sanity - VMS- Opportunity Email Communication Page - Sanity Test', () => {
  let opportunityEmailCommunicationPage: OpportunityEmailCommunicationComponent;
  let context: BrowserContext;
  let page: Page;
  let organizationId: string;
  let eventId: string;
  let emailSentHistoryPayload: sentHistoryResponse[];

  test.beforeAll(async ({ browser }) => {
    context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    page = await context.newPage();
    const apiBaseUrl = adminUrl.split('/admin')[0];
    opportunityEmailCommunicationPage = new OpportunityEmailCommunicationComponent(page);

    // await page.goto(admin_homeUrl);
    // await expect(opportunityEmailCommunicationPage.locators.homeIcon).toBeVisible();
    await softReloadAdminDashboard(page);
    await page.waitForURL(/\/account\/manage\/\d+/);
    const currentUrl = page.url();
    const orgIdMatch = currentUrl.match(/\/account\/manage\/(\d+)/);
    organizationId = orgIdMatch ? orgIdMatch[1] : '';

    await opportunityEmailCommunicationPage.clickOpportunityEmailCommunicationButton();
    await page.waitForURL(/\/eventDetails\/\d+#email-communications,EmailSentHistory/i, {
      timeout: 30_000,
    });
    const eventUrl = page.url(); // e.g. .../admin/#/eventDetails/12396#email-communications,EmailSentHistory
    const evtMatch = eventUrl.match(/\/eventDetails\/(\d+)/);
    eventId = evtMatch?.[1] ?? '';
    expect(eventId, 'eventId not found in eventDetails URL').not.toBe('');

    const response = await page.request.get(
      `${apiBaseUrl}/api/v1/organization/${organizationId}/event/${eventId}/sent_history`
    );
    const payload = await response.json().catch(() => null);
    emailSentHistoryPayload = Array.isArray(payload) ? payload : [];
  });

  test.afterAll(async () => {
    await context.close();
  });

  test('Verify navigation to Email Communication tab and all sent emails are listed', async () => {
    const sampleKeys = Object.keys({} as sentHistoryResponse);
    const firstRecord = emailSentHistoryPayload[0];

    const recordKeys = Object.keys(firstRecord);
    sampleKeys.forEach((key) => {
      expect(recordKeys).toContain(key);
    });
    await expect(opportunityEmailCommunicationPage.locators.emailCommunicationPageText).toHaveText(
      'Email History'
    );
  });

  test('Verify the search field functionality', async () => {
    await opportunityEmailCommunicationPage.searchEmailFunctionality().then(async () => {
      await expect(opportunityEmailCommunicationPage.locators.filterText).toBeVisible();
    });
    await opportunityEmailCommunicationPage.locators.clearFiltersIcon.click();
  });

  test("Verify different individual tabs coming in selected email's details modal", async () => {
    await opportunityEmailCommunicationPage.hoverFirstRowOfTable();
    await opportunityEmailCommunicationPage.clickDetailsButtonOfEmailRecord();

    await opportunityEmailCommunicationPage.verifyPreviewMessageTab().then(async () => {
      await expect(opportunityEmailCommunicationPage.locators.previewMessageDiv).toBeVisible();
    });

    await opportunityEmailCommunicationPage.clickDetailsTab().then(async () => {
      await expect(opportunityEmailCommunicationPage.locators.detailsTabTable).toBeVisible();
    });

    await opportunityEmailCommunicationPage.clickDeliveriesTab().then(async () => {
      await expect(opportunityEmailCommunicationPage.locators.deliveriesTabTable).toBeVisible();
    });

    await opportunityEmailCommunicationPage.clickBonusesTab().then(async () => {
      await expect(opportunityEmailCommunicationPage.locators.bonusesTabTable).toBeVisible();
    });

    await opportunityEmailCommunicationPage.locators.detailsTabDoneButton.click();
  });

  test('Verify the Manage Automations tab functionality', async () => {
    await opportunityEmailCommunicationPage.openManageAutomationsTab();
    await opportunityEmailCommunicationPage.clickCreateAutomationButton();
    await opportunityEmailCommunicationPage.selectAutomationType();
    await opportunityEmailCommunicationPage.selectTemplate();
    await opportunityEmailCommunicationPage.selectRecipients();
    const { titleGenerated } = await opportunityEmailCommunicationPage.fillAutomationTitleField();
    await opportunityEmailCommunicationPage.saveAutomation().then(async () => {
      await expect(
        opportunityEmailCommunicationPage.locators.rowLocatorByName(titleGenerated)
      ).toBeVisible();
    });

    await opportunityEmailCommunicationPage.searchAutomation(titleGenerated).then(async () => {
      await opportunityEmailCommunicationPage.changeAutomationStatus();
    });
    await opportunityEmailCommunicationPage.deleteAutomation().then(async () => {
      await expect(
        opportunityEmailCommunicationPage.locators.rowLocatorByName(titleGenerated)
      ).toBeHidden();
    });
  });

  test('Verify the Domain Authentication tab functionality', async ({}) => {
    await opportunityEmailCommunicationPage.openAuthenticateDomainsTab();
    await opportunityEmailCommunicationPage.clickAuthenticateNewDomainsButton();
    const { domainAdded } = await opportunityEmailCommunicationPage.addNewDomain();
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

    await opportunityEmailCommunicationPage.hoverDomainRecord();
    await opportunityEmailCommunicationPage.clickActionsButton();
    await opportunityEmailCommunicationPage.removeDomain().then(async () => {
      await expect(
        opportunityEmailCommunicationPage.locators.domainsTableFirstRow
      ).not.toContainText(domainAdded);
    });
  });
});
