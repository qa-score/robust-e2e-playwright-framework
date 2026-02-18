import { Page } from '@playwright/test';
import { faker } from '@faker-js/faker';

export class OpportunityRolesComponent {
  constructor(private page: Page) {}

  locators = {
    opportunityButton: this.page.getByRole('link', { name: /^opportunities$/i }),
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
    settingsTab: this.page.getByRole('button', { name: /^settings$/i }),
    rolesQualificationsIcon: this.page.getByRole('link', { name: /^roles$/i }),
    rolesQualificationsPageHeading: this.page.getByRole('heading', {
      name: 'Roles',
    }),
    addRolesButton: this.page.getByTestId('vms__roles-tab_button_2982'),
    createNewRoleButton: this.page.getByTestId('vms__roles-tab_link_3935'),
    createNewRoleModalHeading: this.page.getByRole('heading', { name: 'Create New Role' }),
    roleNameLabel: this.page.getByTestId('vms__make-role_input_1786'),
    roleSaveButton: this.page.getByTestId('vms__make-role_button_18308'),
    addedRoleField: this.page.getByTestId('vms__roles-tab_link_1127').nth(3),
    roleNameHeading: this.page.locator('h3.ng-binding[style*="margin-top: 0;"]'),
    takeActionsButton: this.page.getByTestId('vms__roles-tab_button_4991'),
    takeActionsButtonOfQualifications: this.page.getByTestId('vms__qualifications-tab_button_3939'),
    deleteQualificationButton: this.page.getByTestId('vms__qualifications-tab_link_6097'),
    deleteQualificationConfirmation: this.page.getByTestId('vms__delete-qual-popup_button_932'),
    editDetailsButton: this.page.getByTestId('vms__roles-tab_link_6045'),
    roleDescriptionField: this.page.locator('textarea#inputRoleDesc'),
    roleEditSaveButton: this.page.getByTestId('vms__make-role_button_18597'),
    roleDescriptionDisplayField: this.page.locator('pre.pre-text.system-p-text'),
    editVolunteersButton: this.page.getByTestId('vms__roles-tab_link_6448'),
    volunteerName: this.page.getByTestId('vms__select-staff-for-role_link_3188').nth(0),
    volunteerCheckbox: this.page.getByTestId('vms__select-staff-for-role_input_3598').nth(0),
    editVolunteerSaveButton: this.page.getByTestId('vms__select-staff-for-role_button_8462'),
    addedVolunteerDisplayField: this.page.getByTestId('vms__roles-tab_link_22512').first(),
    editRoleManagerButton: this.page.getByTestId('vms__roles-tab_link_10360'),
    searchField: this.page.getByTestId('vms__select-staff-for-role-manager_input_1336'),
    roleManagerCheckbox: this.page.getByTestId('vms__select-staff-for-role-manager_input_3274'),
    editRoleManagerSaveButton: this.page.getByTestId(
      'vms__select-staff-for-role-manager_button_4240'
    ),
    addedRoleManagerDisplayField: this.page.getByTestId('vms__roles-tab_link_27696'),
    createNewQualificationButton: this.page.getByTestId('vms__roles-tab_link_8364'),
    createNewQualificationModalComponent: this.page.locator(
      '.modal-content:has(h2:text("Create New Qualification"))'
    ),
    createNewQualificationModalHeading: this.page.getByRole('heading', {
      name: /Create New Qualification/i,
    }),
    qualificationNameLabel: this.page.getByTestId('vms__create-new-qual_input_2151'),
    qualificationSaveAndAddToRoleButton: this.page.getByTestId('vms__create-new-qual_button_6558'),
    grantQualificationPopupButton: this.page.getByTestId(
      'vms__warning-adding-quals-to-roles_button_969'
    ),
    addedQualificationDisplayField: this.page
      .locator('[data-testid="vms__roles-tab_table_31123"] tbody td')
      .first(),
    deleteRoleModal: this.page.locator('.modal-content'),
    deleteRoleButton: this.page.getByTestId('vms__roles-tab_link_7063'),
    confirmDeleteButton: this.page.getByTestId('vms__delete-role-popup_button_897'),
    roleTab: this.page.getByTestId('vms__roles-qualifications-tab_link_838'),
    opportunityPeoplesTab: this.page.getByRole('button', { name: /^people$/i }),
    QualificationsIcon: this.page.getByRole('link', { name: /^qualifications$/i }),
    addedQualificationField: this.page.getByTestId('vms__qualifications-tab_link_450').first(),
    profileIcon: this.page.getByRole('button', { name: 'profile' }),
    switchToVolunteerViewItem: this.page.getByRole('menuitem', {
      name: 'Switch to Volunteer View',
    }),
    volunteerProfileIcon: this.page.getByTestId('vms__main-navbar_link_16085'),
    logoutOption: this.page.getByRole('menuitem', { name: 'Log Out' }),
    emailField: this.page.getByTestId('vms__login-new_input_11478'),
    switchToManagerView: this.page.getByTestId('vms__main-navbar_link_23683').nth(0),
    readOnlyText: this.page.getByText(
      'Read Only Mode: You do not have permission to create, edit or delete data. Any changes made will not be saved.'
    ),
    volunteerRemoveIcon: this.page.locator(
      'i[uib-tooltip="Remove Volunteers from Role"]:not(.ng-hide)'
    ),
    readOnlyError: this.page.locator('#toast-container .toast-error .toast-message'),
    homeIcon: this.page.getByTestId('vms__main-navbar_link_26861'),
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
    await this.locators.settingsTab.waitFor({ state: 'visible' });
    await this.locators.settingsTab.click();
    await this.locators.rolesQualificationsIcon.waitFor({ state: 'visible' });
    await this.locators.rolesQualificationsIcon.click();
  }
  async clickAddRolesButton() {
    await this.locators.addRolesButton.click();
    await this.locators.createNewRoleButton.waitFor({ state: 'visible' });
    await this.locators.createNewRoleButton.click();
  }
  async createNewRole(): Promise<{
    roleNameGenerated: string;
  }> {
    const randomRoleName = faker.random.alpha(5) + ' Role';
    await this.locators.roleNameLabel.fill(randomRoleName);
    await this.locators.roleSaveButton.click();
    return {
      roleNameGenerated: randomRoleName,
    };
  }
  async openRolesTab() {
    await this.locators.roleTab.click();
  }
  async openAddedRole() {
    await this.locators.addedRoleField.click();
  }
  async clickTakeActionsButton() {
    await this.locators.takeActionsButton.click();
  }
  async clickTakeActionsButtonForQualification() {
    await this.locators.takeActionsButtonOfQualifications.click();
  }
  async deleteAddedQualification() {
    await this.locators.deleteQualificationButton.click();
    await this.locators.deleteQualificationConfirmation.waitFor({ state: 'visible' });
    await this.locators.deleteQualificationConfirmation.click();
  }
  async editRoleDetails(): Promise<{
    roleDescriptionAdded: string;
  }> {
    const roleDescription = 'Automation Role';
    await this.locators.editDetailsButton.waitFor({ state: 'visible' });
    await this.locators.editDetailsButton.click();
    await this.locators.roleDescriptionField.waitFor({ state: 'visible' });
    await this.locators.roleDescriptionField.fill(roleDescription);
    await this.locators.roleEditSaveButton.click();
    return {
      roleDescriptionAdded: roleDescription,
    };
  }
  async editVolunteers(): Promise<{
    selectedVolunteer: string;
  }> {
    await this.locators.editVolunteersButton.waitFor({ state: 'visible' });
    await this.locators.editVolunteersButton.click();

    const volunteerName = await this.locators.volunteerName.textContent();

    await this.locators.volunteerCheckbox.waitFor({ state: 'visible' });
    await this.locators.volunteerCheckbox.click();

    await this.locators.editVolunteerSaveButton.click();

    return {
      selectedVolunteer: volunteerName?.trim() || '',
    };
  }

  async editRoleManager() {
    await this.locators.editRoleManagerButton.waitFor({ state: 'visible' });
    await this.locators.editRoleManagerButton.click();
    // await this.locators.searchField.waitFor({ state: 'visible' });
    // await this.locators.searchField.click();
    // await this.locators.searchField.fill('read');
    await this.locators.roleManagerCheckbox.nth(1).waitFor({ state: 'visible' });
    await this.locators.roleManagerCheckbox.nth(1).click();
    // await this.locators.searchField.clear();
    // await this.locators.searchField.fill('org');
    // await this.locators.roleManagerCheckbox.waitFor({ state: 'visible' });
    // await this.locators.roleManagerCheckbox.click();
    await this.locators.editRoleManagerSaveButton.click();
  }

  async addReadOnlyManager() {
    await this.locators.editRoleManagerButton.waitFor({ state: 'visible' });
    await this.locators.editRoleManagerButton.click();
    await this.locators.searchField.waitFor({ state: 'visible' });
    await this.locators.searchField.click();
    await this.locators.searchField.fill('read');
    await this.locators.roleManagerCheckbox.nth(0).waitFor({ state: 'visible' });
    await this.locators.roleManagerCheckbox.nth(0).click();
    await this.locators.editRoleManagerSaveButton.click();
  }

  async switchToVolunteerView() {
    await this.locators.profileIcon.click();
    await this.locators.logoutOption.waitFor({ state: 'visible' });
    await this.locators.logoutOption.click();
    await this.page.waitForLoadState('load');
  }

  async removeVolunteer() {
    await this.locators.addedVolunteerDisplayField.hover();
    await this.locators.volunteerRemoveIcon.waitFor({ state: 'visible' });
    await this.locators.volunteerRemoveIcon.click();
  }

  async editVolunteerForReadOnly() {
    await this.locators.editVolunteersButton.waitFor({ state: 'visible' });
    await this.locators.editVolunteersButton.click();
    await this.locators.volunteerCheckbox.waitFor({ state: 'visible' });
    await this.locators.volunteerCheckbox.click();
  }
  async openCreateQualificationModal() {
    await this.locators.createNewQualificationButton.waitFor({ state: 'visible' });
    await this.locators.createNewQualificationButton.click();
  }
  async addQualificationInRole(): Promise<{
    addedQualification: string;
  }> {
    const qualificationName = "Role's Qualification";
    await this.locators.qualificationNameLabel.fill(qualificationName);
    await this.locators.qualificationSaveAndAddToRoleButton.click();
    await this.locators.grantQualificationPopupButton.waitFor({ state: 'visible' });
    await this.locators.grantQualificationPopupButton.click();
    await this.page.waitForLoadState('load');
    await this.locators.createNewQualificationModalComponent.waitFor({ state: 'detached' });

    return {
      addedQualification: qualificationName,
    };
  }

  async openQualificationsTab() {
    await this.locators.opportunityPeoplesTab.click();
    await this.locators.QualificationsIcon.waitFor({ state: 'visible' });
    await this.locators.QualificationsIcon.click();
    await this.locators.addedQualificationField.waitFor({ state: 'visible' });
  }

  async deleteRole() {
    await this.locators.deleteRoleButton.waitFor({ state: 'visible' });
    await this.locators.deleteRoleButton.click();
    await this.locators.confirmDeleteButton.waitFor({ state: 'visible' });
    await this.locators.confirmDeleteButton.click();
    await this.locators.deleteRoleModal.waitFor({ state: 'hidden' });
  }
}
