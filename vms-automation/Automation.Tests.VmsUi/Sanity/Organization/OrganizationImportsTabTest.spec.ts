import { expect, test, BrowserContext, Page } from '@playwright/test';
import { OrganizationImportsComponent } from '../../Locators/OrganizationImportsPage';
import { softReloadAdminDashboard } from '../../HelperMethods/Helper';

test.describe("@Sanity - VMS- 'Organization Imports tab' - Sanity Test", () => {
  let context: BrowserContext;
  let page: Page;
  let organizationImportsPage: OrganizationImportsComponent;

  test.beforeAll(async ({ browser }) => {
    context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    page = await context.newPage();
    organizationImportsPage = new OrganizationImportsComponent(page);
    await softReloadAdminDashboard(page);
    await organizationImportsPage.navigateToImportsTab();
  });

  test.afterAll(async () => {
    await context.close();
  });

  test('Login as Organization Manager and verify navigation to imports tab', async () => {
    await expect(organizationImportsPage.locators.importsNavigationLink).toBeVisible();
  });

  test('Verify creation of Volunteer type import', async () => {
    await organizationImportsPage.createNewVolunteerImport();
    await organizationImportsPage.uploadFile();
    await expect(organizationImportsPage.locators.uploadedTextField).toBeVisible();
    await organizationImportsPage.formNextStep();
    await organizationImportsPage.enablingImportsParameters();
    const normalize = (s: string) => s.replace(/\s+/g, ' ').trim();
    const imported = normalize(
      await organizationImportsPage.locators.firstNameImportedField.innerText()
    );
    const mapped = normalize(
      await organizationImportsPage.locators.firstNameMappedField.inputValue()
    );
    expect(mapped).toBe(imported);
    await organizationImportsPage.clickNextStepButton();
    await expect(organizationImportsPage.locators.importInProgressTextField).toBeVisible();
    await organizationImportsPage.completeImportProcess();
    await expect(organizationImportsPage.locators.importsTableFirstRecordTooltip).toHaveAttribute(
      'uib-tooltip',
      'ImportsTabAttachment.csv'
    );
  });

  test('Verify creation of Historical Hours worked type import', async () => {
    await organizationImportsPage.createNewHoursImport();
    await organizationImportsPage.uploadHoursWorkedFile();
    await expect(organizationImportsPage.locators.uploadedTextField).toBeVisible();
    await organizationImportsPage.formNextStep();
    await organizationImportsPage.hoursWorkedImportSetParameters();
    await organizationImportsPage.enablingImportsParameters();
    const normalize = (s: string) => s.replace(/\s+/g, ' ').trim();
    const imported = normalize(
      await organizationImportsPage.locators.firstNameImportedField.innerText()
    );
    const mapped = normalize(
      await organizationImportsPage.locators.firstNameMappedField.inputValue()
    );
    expect(mapped).toBe(imported);
    await organizationImportsPage.clickNextButton();
    await organizationImportsPage.completeHoursImportProcess();
    await expect(organizationImportsPage.locators.importsTableFirstRecordTooltip).toHaveAttribute(
      'uib-tooltip',
      'ImportsHourWorkedTemplate.csv'
    );
    await organizationImportsPage.navigateToVolunteersTab();
    await organizationImportsPage.searchVolunteerProfile();
    await organizationImportsPage.openHoursWorkedTab();
    await expect(organizationImportsPage.locators.hoursTableTotalHoursColumn).toContainText(
      /4hr\s*45m/i
    );
  });
});
