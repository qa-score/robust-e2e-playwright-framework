import { Locator, Page, expect } from '@playwright/test';

export class LoginComponent {
  constructor(private page: Page) {}

  get emailField(): Locator {
    return this.page.getByTestId('vms-login-email-input');
  }
  get passwordField(): Locator {
    return this.page.getByTestId('vms-login-password-input');
  }
  get loginButton(): Locator {
    return this.page.getByTestId('vms-login-submit-button');
  }
  get overviewLinkOverHome(): Locator {
    return this.page.getByTestId('vms__organization-administration_link_2774');
  }
  get homeLinkOverHome(): Locator {
    return this.page.getByTestId('vms__main-navbar_link_29815');
  }
  get volunteerEmailField(): Locator {
    return this.page.getByLabel('Email', { exact: true });
  }
  get volunteerEmailNextButton(): Locator {
    return this.page.getByRole('button', { name: /^next$/i });
  }
  get volunteerPasswordField(): Locator {
    return this.page.getByLabel('Password', { exact: true });
  }
  get volunteerLoginButton(): Locator {
    return this.page.getByRole('button', { name: /^log ?in$/i });
  }
  get homeLinkOverVolunteer(): Locator {
    return this.page.getByTestId('vms__main-navbar_link_785');
  }

  async loginInfo(email: string, password: string) {
    for (let i = 0; i < 3; i++) {
      try {
        await this.page.waitForLoadState('load');
        await this.emailField.waitFor({ state: 'visible', timeout: 20000 });
        await this.emailField.fill(email);
        await this.passwordField.fill(password);
        await expect(this.loginButton).toBeEnabled({ timeout: 5000 });

        await this.loginButton.dblclick({ force: true });
        return;
      } catch {
        await this.page.waitForTimeout(10000);
      }
    }
    throw new Error('Login failed after retries.');
  }

  async loginVolunteer(email: string, password: string) {
    await this.volunteerEmailField.waitFor({ state: 'visible', timeout: 20000 });
    await this.volunteerEmailField.fill(email);
    await this.volunteerEmailNextButton.click();
    await this.volunteerPasswordField.waitFor({ state: 'visible', timeout: 20000 });
    await this.volunteerPasswordField.fill(password);
    await this.volunteerLoginButton.click();
  }
}
