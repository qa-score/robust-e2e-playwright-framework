import { Locator, Page, expect } from '@playwright/test';
import { generateSecurePassword } from '../HelperMethods/Helper';
import { faker } from '@faker-js/faker';

export class OrganizationNotificationComponent {
  constructor(private page: Page) {}

  locators = {
    myOrganizationMenu: this.page.getByTestId('vms__main-navbar_link_1909'),
    organizationCard: this.page.locator('[data-cy="organization_card"]', {
      hasText: 'TestBench UI Automation 01',
    }),
    opportunitiesTab: this.page.getByRole('link', { name: 'Opportunities' }),
    reportsTab: this.page.getByRole('link', { name: 'Reports' }),
    controlsTab: this.page.getByRole('button', { name: 'Controls' }),
    notificationsTab: this.page.getByRole('link', { name: 'Notifications', exact: true }),
    notificationsTabNavbarLink: this.page.getByTestId('vms__main-navbar_link_32801'),
    signUpSendEmailInput: this.page.getByTestId(
      'vms__organization-notification-settings_input_1675'
    ),
    signUpSendEmailToggle: this.page
      .getByTestId('vms__organization-notification-settings_input_1675')
      .locator('xpath=following-sibling::span[1]'),
    signUpBellInput: this.page.getByTestId('vms__organization-notification-settings_input_2936'),
    signUpBellToggle: this.page
      .getByTestId('vms__organization-notification-settings_input_2936')
      .locator('xpath=following-sibling::span[1]'),
    applySendEmailInput: this.page.getByTestId(
      'vms__organization-notification-settings_input_4739'
    ),
    applySendEmailToggle: this.page
      .getByTestId('vms__organization-notification-settings_input_4739')
      .locator('xpath=following-sibling::span[1]'),
    applyNotificationBellInput: this.page.getByTestId(
      'vms__organization-notification-settings_input_5995'
    ),
    applyNotificationBellToggle: this.page
      .getByTestId('vms__organization-notification-settings_input_5995')
      .locator('xpath=following-sibling::span[1]'),
    signupWorkflowTab: this.page.getByRole('link', { name: /^Signup Workflow$/i }),
    automaticApprovalCheckbox: this.page.getByTestId('vms__org-settings_input_765'),
    manualApprovalCheckbox: this.page.getByTestId('vms__org-settings_input_1242'),
    signupBtnInput: this.page.getByTestId('vms__org-settings_input_3128'),
    signupBtnToggle: this.page
      .getByTestId('vms__org-settings_input_3128')
      .locator('xpath=following-sibling::span[contains(@class,"setting-slider")]'),
    qualificationsInput: this.page.getByTestId('vms__org-settings_input_5225'),
    qualificationsToggle: this.page
      .getByTestId('vms__org-settings_input_5225')
      .locator('xpath=following-sibling::span[contains(@class,"setting-slider")]'),
    approvalButton: this.page.getByTestId('vms__org-permission-modal_button_1573'),
    settingsTab: this.page.getByRole('button', { name: /^settings$/i }),
    publicPageDesignTab: this.page.getByRole('link', { name: /^Public Page Design$/i }),
    publicPageLink: this.page.getByTestId('vms__organization-details_link_6786'),
    profileIcon: this.page.getByTestId('vms__main-navbar_link_16085'),
    logoutOption: this.page.getByTestId('vms__main-navbar_link_23683').last(),
    organizationSignupButton: this.page.getByTestId('vms__landing-event-detail_button_20642'),
    formEmailField: this.page.getByTestId('vms__staff-form-login-popup_input_7013'),
    emailNextButton: this.page.getByTestId('vms__staff-form-login-popup_button_11130'),
    formFirstNameField: this.page.getByTestId('vms__staff-form-login-popup_input_25534'),
    formLastNameField: this.page.getByTestId('vms__staff-form-login-popup_input_27004'),
    formPasswordField: this.page.getByTestId('vms__staff-form-login-popup_input_28504'),
    formPasswordField1: this.page.getByTestId('vms__staff-form-login-popup_input_16702'),
    formNextButton1: this.page.getByTestId('vms__staff-form-login-popup_button_19324'),
    authenticationCheckbox1: this.page.getByTestId('vms__staff-form-login-popup_input_29614'),
    authenticationCheckbox2: this.page.getByTestId('vms__staff-form-login-popup_input_30212'),
    nextButton: this.page.getByTestId('vms__staff-form-login-popup_button_32886'),
    bioField: this.page.locator(
      'textarea[ng-model="regQuestions.access.userProfile.personalProfileDetails"]'
    ),
    nextButton1: this.page.getByTestId('vms__registration-questions_button_2642'),
    qualificationCheckbox: this.page.getByTestId('vms__pick-qualifications_input_2005').nth(0),
    formNextStep: this.page.getByTestId('vms__pick-qualifications_button_3303'),
    homeButton: this.page.getByTestId('vms__main-navbar_link_24697'),
    formOkButton: this.page.getByTestId('vms__you-are-registered_button_2960'),
    homeIcon: this.page.getByTestId('vms__main-navbar_link_785'),
    switchToManagerView: this.page.getByRole('link', { name: 'Switch to Manager View' }),
    notificationsIcon: this.page
      .getByRole('button', { name: 'help' })
      .filter({ has: this.page.locator('svg[aria-label="Notifications"]') })
      .first(),
    emailField: this.page.getByTestId('vms__login-new_input_11478'),
    passwordField: this.page.getByTestId('vms__login-new_input_12162'),
    loginButton: this.page.getByTestId('vms__login-new_button_14583'),
    notificationsMessageText: this.page.getByRole('menuitem').first().locator('p'),
    clearAllNotificationsButton: this.page.getByRole('button', { name: /clear all/i }),
  };

  async ensureOn(input: Locator, toggle: Locator) {
    if (!(await input.isChecked())) {
      await toggle.waitFor({ state: 'visible' });
      await toggle.click();
    }
  }

  async ensureOff(input: Locator, toggle: Locator) {
    if (await input.isChecked()) {
      await toggle.waitFor({ state: 'visible' });
      await toggle.click();
      await expect(input).not.toBeChecked();
    }
  }

  async navigateToOrganizationNotificationsTab() {
    await this.page.waitForLoadState('domcontentloaded');
    await this.locators.controlsTab.click();
    await this.locators.notificationsTab.click();
  }

  async turnOnNotificationsForSignUp() {
    await this.ensureOn(this.locators.signUpSendEmailInput, this.locators.signUpSendEmailToggle);
    await this.ensureOn(this.locators.signUpBellInput, this.locators.signUpBellToggle);
  }

  async turnOnNotificationsForApplying() {
    await this.ensureOn(this.locators.applySendEmailInput, this.locators.applySendEmailToggle);
    await this.ensureOn(
      this.locators.applyNotificationBellInput,
      this.locators.applyNotificationBellToggle
    );
  }

  async navigateToSignupWorkflowTab() {
    await this.locators.signupWorkflowTab.click();
  }

  async turnOnManualApprovals() {
    const isManualApprovalCheckboxChecked = await this.locators.manualApprovalCheckbox.isChecked();
    if (!isManualApprovalCheckboxChecked) {
      await this.locators.manualApprovalCheckbox.click();
    }
  }

  async turnOnAutomaticApprovals() {
    const isAutomaticApprovalCheckboxChecked =
      await this.locators.automaticApprovalCheckbox.isChecked();
    if (!isAutomaticApprovalCheckboxChecked) {
      await this.locators.automaticApprovalCheckbox.click();
    }
  }

  async turnOnSignupButtonStateSwitch() {
    await this.locators.signupBtnToggle.setChecked(true);
    await this.locators.qualificationsToggle.setChecked(true);
  }

  async approveAutomaticApprovals() {
    await this.locators.approvalButton.click();
  }
  async navigateToPublicPageDesignTab() {
    await this.locators.settingsTab.click();
    await this.locators.publicPageDesignTab.click();
  }

  async openPublicPageForOrganization() {
    const link = this.locators.publicPageLink;
    await link.waitFor({ state: 'visible' });
    await link.evaluate((a: HTMLAnchorElement) => a.setAttribute('target', '_self'));
    await link.click();
    await this.page.waitForURL(/#\/join-party(\?.*)?/, { timeout: 30_000 });
    await this.page.waitForLoadState('load');
  }

  async logoutOrganization() {
    await this.locators.profileIcon.click();
    await this.locators.logoutOption.click();
    await this.page.waitForLoadState('load');
  }

  async fillingSignupForm(): Promise<{
    addedEmail: string;
  }> {
    const firstNameText = 'automation';
    const lastNameText = 'Test';
    const password = await generateSecurePassword();
    const formBioField = 'Test automation';
    const randomEmail = faker.random.alphaNumeric(8).toLowerCase() + '@test.com';
    await this.locators.organizationSignupButton.click();
    await this.locators.formEmailField.fill(randomEmail);
    await this.locators.emailNextButton.click();
    await this.locators.formFirstNameField.waitFor({ state: 'visible' });
    await this.locators.formFirstNameField.fill(firstNameText);
    await this.locators.formLastNameField.fill(lastNameText);
    await this.locators.formPasswordField.fill(password);
    await this.locators.authenticationCheckbox1.click();
    await this.locators.authenticationCheckbox2.click();
    await this.locators.nextButton.click();
    await this.locators.bioField.fill(formBioField);
    await this.locators.nextButton1.click();
    await this.locators.qualificationCheckbox.click();
    await this.locators.formNextStep.click();
    await this.locators.homeButton.click();
    return {
      addedEmail: randomEmail,
    };
  }

  async loginManager() {
    await this.locators.switchToManagerView.waitFor({ state: 'visible' });
    await this.locators.switchToManagerView.click();
    await this.page.waitForURL('**/admin/#/login-admin');
  }

  async loginInfo(email: string, password: string) {
    for (let i = 0; i < 3; i++) {
      try {
        await this.page.waitForLoadState('load');
        await this.locators.emailField.waitFor({ state: 'visible', timeout: 20000 });
        await this.locators.emailField.fill(email);
        await this.locators.passwordField.fill(password);
        await this.locators.loginButton.click();
        return;
      } catch {
        void 0;
      }
    }
    throw new Error('Login failed after retries.');
  }

  async navigationamongTabsForApplying() {
    await this.locators.opportunitiesTab.click();
    await this.locators.controlsTab.click();
    await this.locators.settingsTab.click();
    await this.locators.reportsTab.click();
  }

  async navigationamongTabsForSignup() {
    await this.locators.opportunitiesTab.click();
    await this.locators.controlsTab.click();
    await this.locators.reportsTab.click();
  }

  async openNotificationsSection() {
    await this.locators.notificationsIcon.waitFor({ state: 'visible' });
    await this.locators.notificationsIcon.click();
  }

  /* Extract the first substring wrapped in parentheses.
   Regex breakdown:
   \(         : literal '('
   ([^)]+)    : capture one or more characters that are NOT ')'
   \)         : literal ')'
  */
  async getEmailFromFirstNotification(): Promise<string> {
    const txt = (await this.locators.notificationsMessageText.textContent()) || '';
    const m = txt.match(/\(([^)]+)\)/);
    return m ? m[1].trim() : '';
  }

  async clearNotifications() {
    await this.locators.clearAllNotificationsButton.click();
  }
}
