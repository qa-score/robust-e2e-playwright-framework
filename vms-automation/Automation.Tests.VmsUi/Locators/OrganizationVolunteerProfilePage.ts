import { expect, Page } from '@playwright/test';

export class OrganizationVolunteerProfileComponent {
  constructor(private page: Page) {}

  locators = {
    myOrganizationMenu: this.page.getByTestId('vms__main-navbar_link_1909'),
    organizationCard: this.page.locator('[data-cy="organization_card"]', {
      hasText: 'TestBench UI Automation 01',
    }),
    peopleTab: this.page.getByRole('button', { name: 'People' }),
    volunteersTab: this.page.getByRole('link', { name: 'Volunteers' }),
    volunteerProfile: this.page.locator('(//div[@ng-click="viewVolunteerProfile(item)"])[1]'),
    volunteerPageSummaryButton: this.page.getByTestId(
      'vms__organization-staff-modal-new_link_3262'
    ),
    volunteerProfileSendMessage: this.page.locator(
      '(//button[normalize-space()="Send Message"])[1]'
    ),
    volunteerProfileMessage: this.page.locator('(//div[@class="ql-editor ql-blank"])[1]'),
    volunteerProfileSendMessageButton: this.page.getByTestId(
      'vms__SendMessagePopupView_button_23600'
    ),
    volunteerProfileDetails: this.page.getByRole('link', {
      name: 'Profile Details',
    }),
    volunteerProfileCustomQuestionsResponses: this.page.getByRole('link', {
      name: 'Custom Question Responses',
    }),
    volunteerProfileEmailHistory: this.page.getByRole('link', {
      name: 'Email History',
    }),
    volunteerProfileTags: this.page.getByTestId('vms__organization-staff-modal-new_link_4780'),
    volunteerProfileInternalNotes: this.page.getByRole('link', {
      name: 'Internal Notes',
    }),
    volunteerProfileQualifications: this.page.getByTestId(
      'vms__organization-staff-modal-new_link_5348'
    ),
    volunteerProfileAvailability: this.page.getByTestId(
      'vms__organization-staff-modal-new_link_5651'
    ),
    volunteerProfileOpportunities: this.page.getByTestId(
      'vms__organization-staff-modal-new_link_5952'
    ),
    volunteerProfileSchedule: this.page.getByTestId('vms__organization-staff-modal-new_link_6258'),
    volunteerProfileHoursWorked: this.page.getByTestId(
      'vms__organization-staff-modal-new_link_7007'
    ),
    volunteerProfilePermissions: this.page.getByTestId(
      'vms__organization-staff-modal-new_link_7323'
    ),
    volunteerProfileEdit: this.page.getByTestId('vms__user-account-details-tmpl-new_button_319'),
    profileInfo: this.page.locator('//h3[normalize-space()="Profile Information"]'),
    volunteerProfileFirstName: this.page
      .getByRole('cell', { name: 'First Name' })
      .getByRole('textbox'),
    newUpdateModalElement: this.page.locator('#pendo-guide-container'),
    newUpdateModalCloseButton: this.page
      .locator('#pendo-guide-container')
      .locator('button[aria-label="Close"]'),
    homeIcon: this.page.getByTestId('vms__main-navbar_link_26861'),
    switchOrg: this.page.getByRole('button', { name: 'Switch Organization (2)' }),
    org2Link: this.page.getByTestId('organization-picker-item-2253'),
    org1Link: this.page.getByTestId('organization-picker-item-2252'),
    doneButton: this.page.getByTestId('vms__organization-staff-modal-new_button_167955'),
    warningOkButton: this.page.getByTestId('vms__base-warning-popup_button_1190'),
  };

  async navigateToOrganizationVolunteerProfile() {
    await this.page.waitForLoadState('domcontentloaded');
    await this.locators.switchOrg.click();
    await this.locators.org2Link.waitFor({ state: 'visible' });
    await this.locators.org2Link.click();
    await this.page.waitForLoadState('domcontentloaded');
    await this.locators.peopleTab.waitFor({ state: 'visible' });
    await this.locators.peopleTab.click();
    await this.locators.volunteersTab.waitFor({ state: 'visible' });
    await this.locators.volunteersTab.click();
    await this.page.waitForLoadState('domcontentloaded');
    await this.locators.volunteerProfile.waitFor({ state: 'visible' });
    await this.locators.volunteerProfile.click();
  }

  async sendMessageVolunteerProfile() {
    await this.locators.volunteerProfileSendMessage.click();
    await this.locators.volunteerProfileMessage.fill('This is a test message');
    await this.locators.volunteerProfileSendMessageButton.click();
  }
  async switchOrg() {
    await this.locators.doneButton.click();
    //await this.locators.warningOkButton.click();
    await this.locators.switchOrg.click();
    await this.locators.org1Link.waitFor({ state: 'visible' });
    await this.locators.org1Link.click();
  }

  async clickOnEachTabOnLeftSide() {
    await this.locators.volunteerProfileDetails.click();
    await this.locators.volunteerProfileCustomQuestionsResponses.click();
    await this.locators.volunteerProfileEmailHistory.click();
    await this.locators.volunteerProfileTags.click();
    await this.locators.volunteerProfileInternalNotes.click();
    await this.locators.volunteerProfileQualifications.click();
    await this.locators.volunteerProfileAvailability.click();
    await this.locators.volunteerProfileOpportunities.click();
    await this.locators.volunteerProfileSchedule.click();
    await this.locators.volunteerProfileHoursWorked.click();
    await this.locators.volunteerProfilePermissions.click();
  }

  async volunteerProfileEdit() {
    await this.locators.volunteerProfileDetails.click();
    await expect(this.locators.profileInfo).toBeVisible();
    await this.locators.volunteerProfileEdit.click();
    await this.locators.volunteerProfileFirstName.clear();
    await this.locators.volunteerProfileFirstName.fill('Mark');
  }
}
