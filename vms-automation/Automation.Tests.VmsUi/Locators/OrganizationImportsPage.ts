import { Page } from '@playwright/test';
import path from 'path';

export class OrganizationImportsComponent {
  constructor(private page: Page) {}

  locators = {
    settingsTabButton: this.page.getByRole('button', { name: 'Settings' }),
    importsTab: this.page.getByRole('link', { name: 'Imports' }),
    createNewImportButton: this.page.getByTestId('vms__import-history_button_3253'),
    volunteersGetStartedButton: this.page.getByTestId('vms__create-new-import_button_0'),
    chooseCsvFileButton: this.page.getByTestId('vms__step-1-upload_button_732'),
    csvFileInputField: this.page.getByTestId('vms__step-1-upload_input_961'),
    uploadedTextField: this.page.locator('span:has(i.fa-check):has-text("Uploaded")'),
    formNextStep1: this.page.getByTestId('vms__import-workflow_button_5609'),
    gdprCheckbox: this.page.getByTestId('vms__step-2-parameters_input_9465'),
    formNextStep2: this.page.getByTestId('vms__import-workflow_button_5609'),
    firstNameImportedField: this.page.getByTestId('vms__step-3-map_button_1488').nth(0),
    firstNameMappedField: this.page.getByTestId('vms__step-3-map_input_4586').nth(0),
    lastNameImportedField: this.page.getByTestId('vms__step-3-map_button_1488').nth(1),
    lastNameMappedField: this.page.getByTestId('vms__step-3-map_input_4586').nth(1),
    formNextStep3: this.page.getByTestId('vms__import-workflow_button_5609'),
    formContinueButton: this.page.getByTestId('vms__mapping-warning_button_1342'),
    formSubmitButton: this.page.getByTestId('vms__import-workflow_button_5609'),
    importInProgressTextField: this.page.locator(
      '//label[contains(@class,"mb-15") and normalize-space()="Import In Progress"]'
    ),
    importDoneButton: this.page.getByTestId('vms__import-workflow_button_6197'),
    importsTableFirstRecordTooltip: this.page
      .getByTestId('vms__import-history_table_7231')
      .locator('tbody tr')
      .first()
      .locator('td')
      .nth(2)
      .locator('[uib-tooltip]'),
    importsNavigationLink: this.page.getByTestId('vms__main-navbar_link_30228'),
    hoursWorkedGetStartedButton: this.page.getByTestId('vms__create-new-import_button_1'),
    selectOpportunityButton: this.page.getByTestId('vms__step-2-parameters_button_4716'),
    selectOpportunity: this.page.getByTestId('vms__step-2-parameters_link_7088').nth(0),
    peopleTab: this.page.getByRole('button', { name: 'People' }),
    volunteersTab: this.page.getByRole('link', { name: 'Volunteers' }),
    searchVolunteerField: this.page.getByPlaceholder('Search Volunteers'),
    volunteerTableFirstRecord: this.page.locator('[data-col-name="PROFILE"] a.ng-binding', {
      hasText: /Bloomerang Automation/i,
    }),
    hoursWorkedTab: this.page.getByTestId('vms__organization-staff-modal-new_link_7007'),
    hoursTableTotalHoursColumn: this.page.locator(
      '[data-testid="vms__sub-service-time-view_table_21084"] tbody > tr:nth-of-type(2) td[data-title="Total Hours"]'
    ),
  };

  async navigateToImportsTab() {
    await this.page.waitForLoadState('domcontentloaded');
    await this.locators.settingsTabButton.waitFor({ state: 'visible' });
    await this.locators.settingsTabButton.click();
    await this.locators.importsTab.click();
    await this.locators.createNewImportButton.waitFor({ state: 'visible' });
  }

  async createNewVolunteerImport() {
    await this.locators.createNewImportButton.click();
    await this.locators.volunteersGetStartedButton.click();
  }

  async uploadFile() {
    const filePath = path.resolve('Automation.Tests.VmsUi/Sanity/Assets/ImportsTabAttachment.csv');
    //await this.locators.chooseCsvFileButton.click();
    await this.locators.csvFileInputField.setInputFiles(filePath);
    await this.locators.uploadedTextField.waitFor({ state: 'visible' });
  }

  async formNextStep() {
    await this.locators.formNextStep1.click();
  }

  async enablingImportsParameters() {
    await this.locators.gdprCheckbox.click();
    await this.locators.formNextStep2.click();
    await this.locators.firstNameImportedField.waitFor({ state: 'visible' });
  }

  async clickNextStepButton() {
    await this.locators.formNextStep3.click();
    await this.locators.formContinueButton.click();
    await this.locators.formSubmitButton.click();
  }

  async completeImportProcess() {
    await this.locators.importDoneButton.waitFor({ state: 'visible' });
    await this.locators.importDoneButton.click();
    await this.locators.importsTableFirstRecordTooltip.waitFor({ state: 'visible' });
  }

  async completeHoursImportProcess() {
    await this.locators.importDoneButton.waitFor({ state: 'visible' });
    await this.locators.importDoneButton.click();
    await this.locators.importsTableFirstRecordTooltip.waitFor({ state: 'visible' });
  }

  async createNewHoursImport() {
    await this.locators.createNewImportButton.click();
    await this.locators.hoursWorkedGetStartedButton.click();
  }

  async uploadHoursWorkedFile() {
    const filePath = path.resolve(
      'Automation.Tests.VmsUi/Sanity/Assets/ImportsHourWorkedTemplate.csv'
    );
    await this.locators.csvFileInputField.setInputFiles(filePath);
    await this.locators.uploadedTextField.waitFor({ state: 'visible' });
  }

  async hoursWorkedImportSetParameters() {
    await this.locators.selectOpportunityButton.click();
    await this.locators.selectOpportunity.waitFor({ state: 'visible' });
    await this.locators.selectOpportunity.click();
  }

  async clickNextButton() {
    await this.locators.formNextStep3.click();
    await this.locators.formSubmitButton.click({ force: true });
    await this.locators.importInProgressTextField.waitFor({ state: 'visible' });
  }

  async navigateToVolunteersTab() {
    await this.locators.peopleTab.waitFor({ state: 'visible' });
    await this.locators.peopleTab.click();
    await this.locators.volunteersTab.click();
  }

  async searchVolunteerProfile() {
    await this.locators.searchVolunteerField.waitFor({ state: 'visible' });
    await this.locators.searchVolunteerField.fill('bloomerang');
    await this.locators.volunteerTableFirstRecord.waitFor({ state: 'visible' });
    await this.locators.volunteerTableFirstRecord.click();
  }

  async openHoursWorkedTab() {
    await this.locators.hoursWorkedTab.waitFor({ state: 'visible' });
    await this.locators.hoursWorkedTab.click();
    await this.locators.hoursTableTotalHoursColumn.waitFor({ state: 'visible' });
  }
}
