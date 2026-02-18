import { Locator, Page } from '@playwright/test';
export class OpportunityComponent {
  constructor(private page: Page) {}
  locators = {
    switchLink: this.page.getByRole('link', { name: 'Switch to Volunteer view' }),
    emailField: this.page.locator('#email'),
    nextButton: this.page.getByRole('button', { name: 'Next' }),
    passwordField: this.page.locator('#outlined-adornment-password'),
    loginSubmitButton: this.page.getByRole('button', { name: 'Log in' }),
    popupCloseIcon: this.page.getByTestId('popup-x-button'),
  };

  get myOpportunitiesvolunteer(): Locator {
    return this.page.locator('[data-testid="vms__main-navbar_link_2477"]');
  }
  get oppLink(): Locator {
    return this.page.getByTestId('vms__main-navbar_link_25928');
  }
  get opportunityCard(): Locator {
    return this.page.locator('event-preview-card .event-card', {
      has: this.page.getByRole('heading', { name: 'Automation opportunity', exact: true }),
    });
  }
  get myOpportunitiesdropdown(): Locator {
    return this.page.getByTestId('vms__my-events_button_12775').nth(0);
  }
  get myOppdropdownMyoverviewOption(): Locator {
    return this.page.getByRole('menu').getByTestId('vms__my-events_link_13369');
  }
  get homeIcon(): Locator {
    return this.page.getByTestId('vms__main-navbar_link_26861');
  }
  get myOppoverviewModal(): Locator {
    return this.page.locator("//button[normalize-space()='Ok']");
  }
  get additionDetailsButton(): Locator {
    return this.page.locator('[data-testid="vms__my-event-detail-modal_link_1119"]');
  }
  get myOppaddhoursModal(): Locator {
    return this.page.getByRole('menu').getByText('Add Hours Worked');
  }
  get clickCloseICon(): Locator {
    return this.page.getByTestId('vms__ServiceTimePopupView_button_93');
  }
  get dateField(): Locator {
    return this.page.locator('[data-testid="vms__ServiceTimePopupView_input_4571"]');
  }
  get myOppviewpageModal(): Locator {
    return this.page.getByRole('menu').getByTestId('vms__my-events_link_15327');
  }
  get myOppremoveModal(): Locator {
    return this.page.getByRole('menu').getByTestId('vms__my-events_link_15752');
  }
  get removeButton(): Locator {
    return this.page.getByTestId('vms__event-account-delete_button_949').first();
  }
  get removeConfirmButton(): Locator {
    return this.page.getByTestId('vms__generic-confirm-dialog_button_842');
  }
  get removeModal(): Locator {
    return this.page.getByTestId('vms__preview-event-details_button_3017');
  }
  get closeModal1(): Locator {
    return this.page.getByTestId('vms__event-account-delete_button_834');
  }
  get myOppocard(): Locator {
    return this.page.getByRole('menu').getByTestId('vms__my-events_link_13369').nth(0);
  }
  get opportunityLink(): Locator {
    return this.page.getByTestId('vms__main-navbar_link_33662');
  }
  get createOppocard(): Locator {
    return this.page.locator('.fa fa-plus fa-5x text-center i-gery');
  }
  get selectOrgdropdown(): Locator {
    return this.page
      .locator('form div')
      .filter({ hasText: 'My Organizations -- Select' })
      .getByRole('combobox');
  }
  get opportunityNamefield(): Locator {
    return this.page.locator('#inputEventName');
  }
  get startDatecalendar(): Locator {
    return this.page.locator('form div').filter({ hasText: 'Start Date' }).getByRole('button');
  }
  private getCurrentDate(): string {
    const today = new Date();
    return today.getDate().toString().padStart(2, '0');
  }

  get selectStartdate(): Locator {
    const date = this.getCurrentDate();
    return this.page.locator(`(//span[text()="${date}"])[1]`);
  }

  get endDatecalendar(): Locator {
    return this.page.locator('form div').filter({ hasText: 'End Date' }).getByRole('button');
  }

  private getFutureDate(daysToAdd: number): string {
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + daysToAdd);
    return futureDate.getDate().toString();
  }

  async selectEndDate() {
    const futureDate = this.getFutureDate(1);
    if (futureDate.length === 1) {
      await this.page.locator(`//span[text()="0${futureDate}"]`).click();
    } else {
      await this.page.locator(`//span[text()="${futureDate}"]`).click();
    }
  }

  get selectTimezoneDropdown(): Locator {
    return this.page.locator("(//label[text()='Timezone']/following::select)[1]");
  }

  get saveOPPButton(): Locator {
    return this.page.locator('button.ng-scope');
  }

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
  async volunteersOpportunitiesnav() {
    await this.myOpportunitiesvolunteer.waitFor({ state: 'visible' });
    await this.myOpportunitiesvolunteer.click();
  }
  async backToOpportunities() {
    await this.oppLink.click();
  }
  async volunteerOppotunityopen() {
    //await this.opportunityCard.hover();
    await this.myOpportunitiesdropdown.waitFor({ state: 'visible' });
    await this.myOpportunitiesdropdown.click();
  }
  async volunteerOppmyOverviewoption() {
    await this.myOppdropdownMyoverviewOption.waitFor({ state: 'visible' });
    await this.myOppdropdownMyoverviewOption.click();
  }
  async volunteeerOppmyOverviewmodal() {
    await this.myOppoverviewModal.waitFor({ state: 'visible' });
    await this.myOppoverviewModal.click();
  }
  async volunteerOppaddhoursmodal() {
    await this.myOppaddhoursModal.click();
  }
  async closeModal() {
    await this.clickCloseICon.click();
  }
  async volunteerOppviewpagemodal() {
    await this.myOppviewpageModal.click();
  }
  async volunteerOppremovemodal() {
    await this.removeModal.waitFor({ state: 'visible' });
    await this.removeModal.click();
  }
  async closeRemoveModal() {
    await this.closeModal1.click();
  }
  async volunteerOppcard() {
    await this.myOppocard.waitFor({ state: 'visible' });
    await this.myOppocard.click();
  }
}
