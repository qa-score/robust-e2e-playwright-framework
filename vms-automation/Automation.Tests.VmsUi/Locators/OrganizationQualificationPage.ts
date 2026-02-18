import { faker } from '@faker-js/faker';
import { Page } from '@playwright/test';

export class OrganizationQualificationComponent {
  constructor(private page: Page) {}

  locators = {
    myOrganizationMenu: this.page.getByTestId('vms__main-navbar_link_1909'),
    organizationCard: this.page.locator('[data-cy="organization_card"]', {
      hasText: 'TestBench UI Automation 01',
    }),
    peopleTab: this.page.getByRole('button', { name: 'People' }),
    qualificationTab: this.page.getByRole('link', { name: 'Qualifications', exact: true }),
    qualificationTabNavbarLink: this.page.getByTestId('vms__main-navbar_link_29288'),
    createNewQualificationButton: this.page.getByTestId('vms__organization-quals_button_1044'),
    qualificationNameLabel: this.page.getByTestId('vms__create-org-qualification_input_1237'),
    qualificationSaveButton: this.page.getByTestId('vms__create-org-qualification_button_10244'),
    firstOrgQualificationColumn: this.page
      .locator('[data-testid="vms__organization-quals_table_6123"] tbody tr')
      .first()
      .locator('td:first-of-type p.ng-binding'),
    searchField: this.page.getByPlaceholder('Search by Qualification'),
    actionsButton: this.page.getByTestId('vms__organization-quals_button_11858'),
    editQualificationButton: this.page.getByTestId('vms__organization-quals_link_12939'),
    deleteQualificationButton: this.page.getByTestId('vms__organization-quals_link_13435'),
    qualificationTableSettingColumn: this.page
      .locator('table[data-testid^="vms__organization-quals_table_"] tbody tr')
      .first()
      .locator('td')
      .nth(2),
    deleteQualificationLabel: this.page.getByTestId('vms__delete-qual_input_1300'),
    deleteButton: this.page.getByTestId('vms__delete-qual_button_1733'),
    privateSettingCheckbox: this.page.getByTestId('vms__create-org-qualification_input_3808'),
    editQualificationSaveButton: this.page.getByTestId('vms__create-org-qualification_button_9390'),
    privateSettingLabelText: this.page.locator(
      'label:has([data-testid="vms__create-org-qualification_input_3808"])'
    ),
    clearSearchIcon: this.page.locator('[ng-click="clearText()"]'),
  };

  async navigateToOrganizationQualificationTab() {
    await this.page.waitForLoadState('domcontentloaded');
    await this.locators.peopleTab.click();
    await this.locators.qualificationTab.click();
  }

  async openCreateNewQualification() {
    await this.locators.createNewQualificationButton.click();
  }

  async createNewQualification(): Promise<{
    qualificationNameGenerated: string;
  }> {
    const randomQualificationName = faker.random.alpha(5) + ' Qualification';
    await this.locators.qualificationNameLabel.waitFor({ state: 'visible' });
    await this.locators.qualificationNameLabel.fill(randomQualificationName);
    await this.locators.qualificationSaveButton.click();
    await this.locators.firstOrgQualificationColumn.waitFor({ state: 'visible' });
    return {
      qualificationNameGenerated: randomQualificationName,
    };
  }

  async searchAddedQualification(qualName: string) {
    await this.locators.searchField.click();
    await this.locators.searchField.fill(qualName);
    await this.locators.firstOrgQualificationColumn.waitFor({ state: 'visible' });
  }

  async hoverAddedQualificationRecord() {
    await this.locators.firstOrgQualificationColumn.hover();
    await this.locators.actionsButton.waitFor({ state: 'visible' });
  }

  async openEditQualificationModal() {
    await this.locators.actionsButton.click();
    await this.locators.editQualificationButton.click();
  }

  async editQualificationSetting(): Promise<{
    privateSettingLabelsText: string;
  }> {
    await this.locators.privateSettingCheckbox.click();
    const labelText = (await this.locators.privateSettingLabelText.innerText())
      .replace(/\s+/g, ' ')
      .trim();
    await this.locators.editQualificationSaveButton.click();
    await this.locators.qualificationTableSettingColumn.waitFor({ state: 'visible' });
    return {
      privateSettingLabelsText: labelText,
    };
  }

  async openDeleteQualificationModal() {
    await this.locators.actionsButton.click();
    await this.locators.deleteQualificationButton.click();
  }

  async deleteQualification() {
    await this.locators.deleteQualificationLabel.waitFor({ state: 'visible' });
    await this.locators.deleteQualificationLabel.fill('Delete');
    await this.locators.deleteButton.click();
  }
  async resetSearchResults() {
    await this.locators.clearSearchIcon.click();
  }
}
