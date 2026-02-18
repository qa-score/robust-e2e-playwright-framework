import { Page } from '@playwright/test';

export class ForgetPasswordComponent {
  constructor(private page: Page) {}

  get forgetPasswordBtn() {
    return this.page.getByTestId('vms-forgot-password-link');
  }

  get switchToManagerView() {
    return this.page.getByRole('link', { name: 'Switch to Manager View' });
  }

  get forgotPasswordEmail() {
    return this.page.getByTestId('vms-forgot-password-email-input');
  }
  get sendEmailBtn() {
    return this.page.getByTestId('vms-forgot-password-submit-button');
  }
  get backToLoginButton() {
    return this.page.getByTestId('vms-back-to-login-link');
  }
  get toastMessage() {
    return this.page.locator('div.toast-message');
  }
  get profileIcon() {
    return this.page.getByRole('button', { name: 'profile' });
  }
  get logoutIcon() {
    return this.page.getByRole('menuitem', { name: 'Log Out' });
  }
  get homeIcon() {
    return this.page.getByTestId('vms__main-navbar_link_26861');
  }

  async logoutApp() {
    await this.profileIcon.waitFor({ state: 'visible' });
    await this.profileIcon.click();
    await this.logoutIcon.waitFor({ state: 'visible' });
    await this.logoutIcon.click();
  }

  async forgotPasswordactions(email: string) {
    await this.page.waitForLoadState('load');
    await this.forgetPasswordBtn.waitFor({ state: 'visible' });
    await this.forgetPasswordBtn.click();
    await this.forgotPasswordEmail.waitFor({ state: 'visible' });
    await this.forgotPasswordEmail.fill(email);
    await this.sendEmailBtn.click();
  }
}
