import { Page } from '@playwright/test';
import { faker } from '@faker-js/faker';

export class OpportunityQualificationsComponent {
  constructor(private page: Page) {}

  locators = {
    opportunityButton: this.page.getByRole('link', { name: 'Opportunities' }),
    opportunityLink: this.page.getByTestId('vms__main-navbar_link_29814'),
    selectOpportunity: this.page
      .locator('[data-testid^="vms__organization-event_table_"] tbody tr')
      .first()
      .locator('a[data-testid^="vms__organization-event_link_"]'),
    showFiltersButton: this.page.getByTestId('vms__organization-event_button_1662'),
    opportuntiyDetailsButton: this.page
      .locator(
        "//div[@ng-if='$index >= MyEventsPaginationCtrl.paginationIndex && $index < MyEventsPaginationCtrl.paginationIndex + MyEventsPaginationCtrl.paginationSize']"
      )
      .first(),
    opportunityPeoplesTab: this.page.getByRole('button', { name: /^people$/i }),
    rolesQualificationsIcon: this.page.getByRole('link', { name: /^qualifications$/i }),
    rolesQualificationsPageHeading: this.page.getByRole('heading', {
      name: 'Qualifications',
    }),
    qualificationDisplayField: this.page.getByTestId('vms__qualifications-tab_link_450'),
    qualificationTakeActionButton: this.page.getByTestId('vms__qualifications-tab_button_3939'),
    addQualificationButton: this.page.getByTestId('vms__qualifications-tab_button_1690'),
    createNewQuailification: this.page.getByTestId('vms__qualifications-tab_link_2542'),
    qualificationNameLabel: this.page.getByTestId('vms__create-new-qual_input_2151'),
    qualificationNameSaveButton: this.page.getByTestId('vms__create-new-qual_button_5078'),
    addedQualificationField: this.page.getByTestId('vms__qualifications-tab_link_450').first(),
    homeIcon: this.page.getByTestId('vms__main-navbar_link_26861'),
    editQualificationDetailsButton: this.page.getByTestId('vms__qualifications-tab_link_4970'),
    qualificationDescriptionField: this.page.locator('textarea#inputQualDesc'),
    qualificationSaveButton: this.page.getByTestId('vms__create-new-qual_button_5563'),
    qualificationDescriptionDisplayField: this.page.locator('pre.pre-text.ng-binding.ng-scope'),
    editVolunteerInQualificationButton: this.page.getByTestId('vms__qualifications-tab_link_5483'),
    qualificationVolunteerCheckbox: this.page
      .getByTestId('vms__select-staff-for-qual_input_3582')
      .nth(1),
    qualificationVolunteerSaveButton: this.page.getByTestId(
      'vms__select-staff-for-qual_button_4579'
    ),
    qualificationVolunteerDisplayField: this.page.getByTestId('vms__qualifications-tab_link_11765'),
    createNewRoleInQualificationButton: this.page.getByTestId('vms__qualifications-tab_link_7677'),
    roleNameField: this.page.getByTestId('vms__make-role_input_1786'),
    roleSaveAndAddtoQualificationButton: this.page.getByTestId('vms__make-role_button_19749'),
    addedRoleDisplayField: this.page.locator(
      'table[data-testid="vms__qualifications-tab_table_14673"] tbody tr td.ng-binding'
    ),
    deleteQualificationButton: this.page.getByTestId('vms__qualifications-tab_link_6097'),
    removeQualificationButton: this.page.getByTestId('vms__delete-qual-popup_button_932'),
    deleteRoleModal: this.page.locator('.modal-content'),
    qualificationsTab: this.page.getByTestId('vms__roles-qualifications-tab_link_1070'),
    settingsTab: this.page.getByRole('button', { name: /^settings$/i }),
    roleTab: this.page.getByRole('link', { name: /^roles$/i }),
    addedRoleField: this.page.getByTestId('vms__roles-tab_link_1127').nth(3),
    takeActionsButton: this.page.getByTestId('vms__roles-tab_button_4991'),
    deleteRoleButton: this.page.getByTestId('vms__roles-tab_link_7063'),
    confirmDeleteButton: this.page.getByTestId('vms__delete-role-popup_button_897'),
  };

  async clickOpportunitiesNavButton() {
    await this.locators.opportunityButton.waitFor({ state: 'visible' });
    await this.locators.opportunityButton.click();
    await this.locators.showFiltersButton.waitFor({ state: 'visible' });
  }
  async clickOpportunityLink() {
    await this.page.waitForLoadState('domcontentloaded');
    await this.locators.selectOpportunity.waitFor({ state: 'visible' });
    await this.locators.selectOpportunity.click();
  }
  async clickRolesQualificationsIcon() {
    await this.locators.opportunityPeoplesTab.waitFor({ state: 'visible' });
    await this.locators.opportunityPeoplesTab.click();
    await this.locators.rolesQualificationsIcon.waitFor({ state: 'visible' });
    await this.locators.rolesQualificationsIcon.click();
  }
  async openQualificationsTab() {
    await this.locators.addQualificationButton.waitFor({ state: 'visible' });
  }
  async clickQualificationTakeActionButton() {
    await this.locators.qualificationTakeActionButton.click();
  }

  async openAddNewQualificationModal() {
    await this.locators.addQualificationButton.waitFor({ state: 'visible' });
    await this.locators.addQualificationButton.click();
    await this.locators.createNewQuailification.waitFor({ state: 'visible' });
    await this.locators.createNewQuailification.click();
  }

  async addQualification(): Promise<{
    qualificationNameGenerated: string;
  }> {
    const randomQualificationName = faker.random.alpha(5) + ' Qualification';
    await this.locators.qualificationNameLabel.waitFor({ state: 'visible' });
    await this.locators.qualificationNameLabel.fill(randomQualificationName);
    await this.locators.qualificationNameSaveButton.click();
    return {
      qualificationNameGenerated: randomQualificationName,
    };
  }
  async editQualificationDetails(): Promise<{
    qualificationDescriptionAdded: string;
  }> {
    const qualificationDescription = 'Automation qualification';
    await this.locators.editQualificationDetailsButton.waitFor({ state: 'visible' });
    await this.locators.editQualificationDetailsButton.click();
    await this.locators.qualificationDescriptionField.waitFor({ state: 'visible' });
    await this.locators.qualificationDescriptionField.fill(qualificationDescription);
    await this.locators.qualificationSaveButton.click();
    return {
      qualificationDescriptionAdded: qualificationDescription,
    };
  }
  async editQualificationStaffDetails() {
    await this.locators.editVolunteerInQualificationButton.waitFor({ state: 'visible' });
    await this.locators.editVolunteerInQualificationButton.click();
    await this.locators.qualificationVolunteerCheckbox.waitFor({ state: 'visible' });
    await this.locators.qualificationVolunteerCheckbox.click();
    await this.locators.qualificationVolunteerSaveButton.click();
  }
  async createNewRoleInQualification(): Promise<{
    roleAddedInQualification: string;
  }> {
    const addedRole = "Qualification's Role";
    await this.locators.createNewRoleInQualificationButton.waitFor({ state: 'visible' });
    await this.locators.createNewRoleInQualificationButton.click();
    await this.locators.roleNameField.waitFor({ state: 'visible' });
    await this.locators.roleNameField.fill(addedRole);
    await this.locators.roleSaveAndAddtoQualificationButton.click();
    return {
      roleAddedInQualification: addedRole,
    };
  }
  async deleteQualification() {
    await this.locators.deleteQualificationButton.waitFor({ state: 'visible' });
    await this.locators.deleteQualificationButton.click();
    await this.locators.removeQualificationButton.waitFor({ state: 'visible' });
    await this.locators.removeQualificationButton.click();
    await this.locators.deleteRoleModal.waitFor({ state: 'hidden' });
  }

  async openRolesTab() {
    await this.locators.settingsTab.waitFor({ state: 'visible' });
    await this.locators.settingsTab.click();
    await this.locators.roleTab.waitFor({ state: 'visible' });
    await this.locators.roleTab.click();
  }
  async openAddedRole() {
    await this.locators.addedRoleField.click();
  }
  async clickTakeActionsButton() {
    await this.locators.takeActionsButton.click();
  }
  async deleteRole() {
    await this.locators.deleteRoleButton.waitFor({ state: 'visible' });
    await this.locators.deleteRoleButton.click();
    await this.locators.confirmDeleteButton.waitFor({ state: 'visible' });
    await this.locators.confirmDeleteButton.click();
    await this.locators.deleteRoleModal.waitFor({ state: 'hidden' });
  }
}
