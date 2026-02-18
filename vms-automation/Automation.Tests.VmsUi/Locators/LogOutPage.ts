import { Page } from '@playwright/test';
export class LogoutComponent {
  constructor(private page: Page) {}

  get profileToggle() {
    return this.page.getByTestId('vms__main-navbar_link_16085');
  }
  get logoutButton() {
    return this.page.getByTestId('vms__main-navbar_link_23683').nth(1);
  }
  get adminProfileIcon() {
    return this.page.getByRole('button', { name: 'profile' });
  }
  get adminLogoutButton() {
    return this.page.getByRole('menuitem', { name: 'Log Out' });
  }
  get emailField() {
    return this.page.getByTestId('vms-login-email-input');
  }
  get homeLinkOverHome() {
    return this.page.getByTestId('vms__main-navbar_link_26861');
  }
  locators = {
    switchLink: this.page.getByRole('link', { name: 'Switch to Volunteer view' }),
    emailField: this.page.locator('#email'),
    nextButton: this.page.getByRole('button', { name: 'Next' }),
    passwordField: this.page.locator('#outlined-adornment-password'),
    loginSubmitButton: this.page.getByRole('button', { name: 'Log in' }),
    popupCloseIcon: this.page.getByTestId('popup-x-button'),
  };

  async switchToVolunteerView(email: string, password: string) {
    await this.locators.switchLink.waitFor({ state: 'visible' });
    await this.locators.switchLink.click();
    await this.locators.emailField.waitFor({ state: 'visible' });
    await this.locators.emailField.fill(email);
    await this.locators.nextButton.click();
    await this.locators.passwordField.waitFor({ state: 'visible' });
    await this.locators.passwordField.fill(password);
    await this.locators.loginSubmitButton.click();
  }

  async logout() {
    await this.profileToggle.waitFor({ state: 'visible' });
    await this.profileToggle.click();
    await this.logoutButton.click();
  }

  async logoutAdmin() {
    await this.adminProfileIcon.waitFor({ state: 'visible' });
    await this.adminProfileIcon.click();
    await this.adminLogoutButton.click();
    await this.emailField.waitFor({ state: 'visible' });
  }
}
