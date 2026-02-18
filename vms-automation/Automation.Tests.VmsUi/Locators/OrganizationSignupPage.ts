import { Page } from '@playwright/test';
import { generateSecurePassword } from '../HelperMethods/Helper';
import { faker } from '@faker-js/faker';

export class OrganizationSignupComponent {
  constructor(private page: Page) {}

  locators = {
    signupWorkflowTab: this.page.getByRole('link', { name: /^Signup Workflow$/i }),
    settingsTab: this.page.getByRole('button', { name: /^settings$/i }),
    publicPageDesignTab: this.page.getByRole('link', { name: /^Public Page Design$/i }),
    publicPageDesignTabNavbarLink: this.page.getByTestId('vms__main-navbar_link_27368'),
    publicPageLink: this.page.getByTestId('vms__organization-details_link_6786'),
    profileIcon: this.page.getByTestId('vms__main-navbar_link_16085'),
    logoutOption: this.page.getByTestId('vms__main-navbar_link_23683').last(),
    organizationSignupButton: this.page.getByTestId('vms__landing-event-detail_button_20642'),
    formEmailField: this.page.getByTestId('vms__staff-form-login-popup_input_7013'),
    emailNextButton: this.page.getByTestId('vms__staff-form-login-popup_button_11130'),
    formFirstNameField: this.page.getByTestId('vms__staff-form-login-popup_input_25534'),
    formLastNameField: this.page.getByTestId('vms__staff-form-login-popup_input_27004'),
    signupFormPasswordField: this.page.getByTestId('vms__staff-form-login-popup_input_28504'),
    loginFormPasswordField: this.page.getByTestId('vms__staff-form-login-popup_input_16702'),
    signupFormNextButton: this.page.getByTestId('vms__staff-form-login-popup_button_19324'),
    publicHomeButton: this.page.getByTestId('vms__you-are-registered_button_2605'),
    authenticationCheckbox: this.page.getByTestId('vms__staff-form-login-popup_input_29614'),
    authenticationCheckboxContinue: this.page.getByTestId(
      'vms__staff-form-login-popup_input_30212'
    ),
    signupFormStepsNextButton: this.page.getByTestId('vms__staff-form-login-popup_button_32886'),
    bioField: this.page.locator(
      'textarea[ng-model="regQuestions.access.userProfile.personalProfileDetails"]'
    ),
    signupQualificationsStepsnextButton: this.page.getByTestId(
      'vms__registration-questions_button_2642'
    ),
    qualificationLink: this.page.getByTestId('vms__main-navbar_link_38121'),
    qualificationCheckbox: this.page.getByTestId('vms__pick-qualifications_input_2005').nth(0),
    signupAvailabilityStepsnextButton: this.page.getByTestId(
      'vms__pick-qualifications_button_3303'
    ),
    formAvailabilityButton: this.page.getByTestId('vms__drag-to-select-table_button_6604').first(),
    signupLastStepsnextButton: this.page.getByTestId(
      'vms__pick-availabilities-account-level_button_5538'
    ),
    homeButton: this.page.getByTestId('vms__main-navbar_link_24697'),
    formOkButton: this.page.getByTestId('vms__you-are-registered_button_2960'),
    homeIcon: this.page.getByTestId('vms__my-selected-shifts_button_8590'),
    switchToManagerView: this.page.getByRole('link', { name: 'Switch to Manager View' }),
    volunteerProfileIcon: this.page.getByTestId('vms__main-navbar_link_16085'),
    logoutVolunteerOption: this.page.getByTestId('vms__main-navbar_link_23683'),
    emailField: this.page.getByTestId('vms__login-new_input_11478'),
    passwordField: this.page.getByTestId('vms__login-new_input_12162'),
    loginButton: this.page.getByTestId('vms__login-new_button_14583'),
    peopleTab: this.page.getByRole('button', { name: 'People' }),
    volunteersTab: this.page.getByRole('link', { name: 'Volunteers' }),
    volunteerSearchField: this.page.getByPlaceholder('Search Volunteers'),
    volunteerProfile: this.page.locator('(//div[@ng-click="viewVolunteerProfile(item)"])[1]'),
    profileDetailsTab: this.page.getByTestId('vms__organization-staff-modal-new_link_3559'),
    myOverviewTab: this.page.getByTestId('vms__preview-org-details_button_2128'),
    qualificationTitle: this.page
      .locator('div', { has: this.page.getByTestId('vms__pick-qualifications_input_2005') })
      .locator('h5')
      .first(),
    qualificationRowText: this.page.locator('div[ng-repeat*="myQuals"] strong.ng-binding'),
    modalOkButton: this.page.getByTestId('vms__org-overview-modal_button_13319'),
    organizationWebsiteLink: this.page.getByTestId('vms__organization-details_link_16378'),
    organizationPhoneBlock: this.page
      .locator('div.row[ng-if="event.details.eventDetail.eventPhoneNumber"]')
      .locator('.col-md-12')
      .locator('div.ng-binding.ng-scope')
      .filter({ has: this.page.locator('.ii-phone-icon-grey') })
      .first(),
    publicPagePhoneBlock: this.page
      .locator('.ii-phone-icon-grey')
      .locator('xpath=parent::div[contains(@class,"ng-binding")]'),
    publicPageWebsiteLink: this.page.getByTestId('vms__preview-org-details_link_3687'),
    homeNavigationIcon: this.page.getByTestId('vms__main-navbar_link_785'),
    modalCloseIcon: this.page.getByTestId('vms__organization-staff-modal-new_button_8225'),
    formNextButton: this.page.getByTestId('vms__staff-form-login-popup_button_11130'),
    signupBtnToggle: this.page
      .getByTestId('vms__org-settings_input_3128')
      .locator('xpath=following-sibling::span[contains(@class,"setting-slider")]'),
    qualificationBtnToggle: this.page
      .getByTestId('vms__org-settings_input_5225')
      .locator('xpath=following-sibling::span[contains(@class,"setting-slider")]'),
    availabilityBtnToggle: this.page
      .getByTestId('vms__org-settings_input_6226')
      .locator('xpath=following-sibling::span[contains(@class,"setting-slider")]'),
    formQuestionsToggle: this.page
      .getByTestId('vms__org-settings_input_4224')
      .locator('xpath=following-sibling::span[contains(@class,"setting-slider")]'),
    controlsTab: this.page.getByRole('button', { name: 'Controls' }),
  };
  fieldValue = (label: string) =>
    this.page.locator(
      `td:has(> strong:has-text("${label}")) div[ng-if="!isEditMode"]:not(.ng-hide):not(.italic-text)`
    );

  async navigateToSignupWorkflowTab() {
    await this.page.waitForLoadState('load');
    await this.locators.controlsTab.click();
    await this.locators.signupWorkflowTab.click();
  }

  async checkSignupConfigurationsStates() {
    await this.locators.signupBtnToggle.setChecked(true);
    //await this.locators.qualificationBtnToggle.setChecked(true);
    await this.locators.availabilityBtnToggle.setChecked(true);
    //await this.locators.formQuestionsToggle.setChecked(true);
  }
  async navigateToPublicPageDesignTab() {
    await this.locators.settingsTab.click();
    await this.locators.publicPageDesignTab.click();
  }
  async getOrganizationInfo(): Promise<{
    addedOrganizationWebsite: string;
  }> {
    await this.locators.organizationWebsiteLink.waitFor({ state: 'visible' });
    const organizationWebsiteName = (
      await this.locators.organizationWebsiteLink.innerText()
    ).trim();
    return {
      addedOrganizationWebsite: organizationWebsiteName,
    };
  }

  /*
  /\D/ = regex that matches any non-digit character (anything except 0–9)
  g = global flag, so it removes all non-digits, not just the first one 
  */

  async getOrganizationPhoneNum(): Promise<{
    addedOrganizationPhone: string;
  }> {
    const organizationPhone = (await this.locators.organizationPhoneBlock.innerText()).replace(
      /\D/g,
      ''
    );
    return {
      addedOrganizationPhone: organizationPhone,
    };
  }

  async openPublicPageForOrganization() {
    const link = this.locators.publicPageLink;
    await link.waitFor({ state: 'visible' });
    await link.evaluate((a: HTMLAnchorElement) => a.setAttribute('target', '_self'));
    await link.click();
    await this.page.waitForURL(/#\/join-party(\?.*)?/, { timeout: 50_000 });
    await this.page.waitForLoadState('load');
  }

  async logoutOrganization() {
    await this.locators.profileIcon.click();
    await this.locators.logoutOption.click();
    await this.page.waitForLoadState('load');
  }

  async navigateToHomeScreen() {
    await this.locators.homeNavigationIcon.click();
  }
  async clickSignupButton() {
    await this.locators.organizationSignupButton.click();
  }

  async fillingSignupForm(): Promise<{
    addedEmail: string;
    //selectedQualification: string;
    addedfirstName: string;
    addedLastName: string;
  }> {
    const firstNameText = 'automation';
    const lastNameText = 'Test';
    const formBioField = 'Test automation';
    const password = await generateSecurePassword();
    const randomEmail = faker.random.alphaNumeric(8).toLowerCase() + '@test.com';
    await this.locators.formEmailField.fill(randomEmail);
    await this.locators.emailNextButton.click();
    await this.locators.formFirstNameField.waitFor({ state: 'visible' });
    await this.locators.formFirstNameField.fill(firstNameText);
    await this.locators.formLastNameField.fill(lastNameText);
    await this.locators.signupFormPasswordField.fill(password);
    await this.locators.authenticationCheckbox.click();
    await this.locators.authenticationCheckboxContinue.click();
    await this.locators.signupFormStepsNextButton.click();
    await this.locators.bioField.fill(formBioField);
    await this.locators.signupQualificationsStepsnextButton.dblclick();
    // await this.locators.qualificationCheckbox.click();
    // const qualificationName = (await this.locators.qualificationTitle.innerText()).trim();
    // await this.locators.signupAvailabilityStepsnextButton.click();
    await this.locators.formAvailabilityButton.click();
    await this.locators.signupLastStepsnextButton.click();
    await this.locators.homeIcon.waitFor({ state: 'visible' });
    await this.locators.homeIcon.click();
    return {
      addedEmail: randomEmail,
      //selectedQualification: qualificationName,
      addedfirstName: firstNameText,
      addedLastName: lastNameText,
    };
  }

  async loginManagerNavigation() {
    await this.locators.switchToManagerView.waitFor({ state: 'visible' });
    await this.locators.switchToManagerView.click();
    await this.page.waitForURL('**/admin/#/login-admin');
  }

  async logoutVolunteer() {
    await this.locators.volunteerProfileIcon.click();
    await this.locators.logoutVolunteerOption.click();
  }

  async loginManager(emailArg: string, passwordArg: string) {
    await this.locators.emailField.fill(emailArg);
    await this.locators.passwordField.fill(passwordArg);
    await this.locators.loginButton.click();
  }

  async loginVolunteer(emailArg: string, passwordArg: string) {
    await this.locators.emailField.fill(emailArg);
    await this.locators.formNextButton.click();
    await this.locators.loginFormPasswordField.fill(passwordArg);
    await this.locators.signupFormNextButton.click();
    await this.locators.publicHomeButton.waitFor({ state: 'visible' });
    await this.locators.publicHomeButton.click();
  }

  async navigateToOrganizationVolunteerProfile() {
    await this.locators.peopleTab.waitFor({ state: 'visible' });
    await this.locators.peopleTab.click();
    await this.locators.volunteersTab.click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  async searchVolunteerByName(volunteerEmail: string) {
    await this.locators.volunteerSearchField.fill(volunteerEmail);
    await this.page.waitForLoadState('load');
    await this.locators.volunteerProfile.click();
  }

  async navigateToProfileDetailsTab() {
    await this.locators.profileDetailsTab.click();
  }

  async getProfileDetails(): Promise<{
    volunteerFirstName: string;
    volunteerLastName: string;
  }> {
    const firstName = (await this.fieldValue('First Name').innerText()).trim();
    const lastName = (await this.fieldValue('Last Name').innerText()).trim();
    return {
      volunteerFirstName: firstName,
      volunteerLastName: lastName,
    };
  }

  async closeDetailsModal() {
    await this.locators.modalCloseIcon.click();
  }
  async navigationToMyOverviewTab() {
    await this.locators.myOverviewTab.waitFor({ state: 'visible' });
    await this.locators.myOverviewTab.click();
    //await this.locators.qualificationRowText.waitFor({ state: 'visible' });
  }
  async closeOverviewModal() {
    await this.locators.modalOkButton.click();
  }
  async getPublicPageWebsiteText(): Promise<string> {
    await this.locators.publicPageWebsiteLink.waitFor({ state: 'visible' });
    return (await this.locators.publicPageWebsiteLink.innerText()).trim();
  }

  /*
  /\D/ = regex that matches any non-digit character (anything except 0–9)
  g = global flag, so it removes all non-digits, not just the first one 
  */

  async getPublicPagePhoneNum(): Promise<{
    publicPreviewPhone: string;
  }> {
    await this.locators.publicPagePhoneBlock.waitFor({ state: 'visible' });
    const publicPagePhone = (await this.locators.publicPagePhoneBlock.innerText()).replace(
      /\D/g,
      ''
    );
    return {
      publicPreviewPhone: publicPagePhone,
    };
  }
}
