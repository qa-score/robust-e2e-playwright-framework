import { Locator, Page } from '@playwright/test';

export class SearchOpportunityComponent {
  constructor(private page: Page) {}

  get searchOpportunitiesnav(): Locator {
    return this.page.locator('li:nth-child(7)').first();
  }

  get homeIcon(): Locator {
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

  async navigatetoSearchOpportunities() {
    await this.searchOpportunitiesnav.click();
  }
}
