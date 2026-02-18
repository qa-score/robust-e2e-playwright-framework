import { Page } from '@playwright/test';

export class AvailabilityComponent {
  constructor(private page: Page) {}

  locators = {
    myAvailabilityMenu: this.page.getByTestId('vms__main-navbar_link_4064'),
    AllDaySlab: this.page.locator(
      '(//button[@data-testid="vms__drag-to-select-table_button_10253"])[1]'
    ),
    uncheckAllDaySlab: this.page.locator(
      '(//button[@data-testid="vms__drag-to-select-table_button_10801"])[1]'
    ),
    partialDaySlab1: this.page.locator('(//td[@id="0-10"])[1]'),
    partialDaySlab2: this.page.locator('(//td[@id="0-11"])[1]'),
    saveButton: this.page.getByTestId('vms__my-availability_button_1946'),
    allDayGreenCells: this.page.locator(
      '//div[contains(@class, "availability-time-slot") and contains(@class, "darker-green") and contains(text(), "All Day")]'
    ),
    addExceptionaldateButton: this.page.locator(
      '(//button[normalize-space()="Add Special Exception Date"])[1]'
    ),
    addButtonOnExceptionaldate: this.page.locator('(//button[normalize-space()="Add"])[1]'),
    exceptionalDateAllDaySlab: this.page
      .getByTestId('vms__drag-to-select-table_button_6604')
      .first(),
    exceptionalDateSaveChangesButton: this.page.getByTestId('vms__my-availability_button_7958'),
    exceptionalDateUncheckAllDaySlab: this.page
      .getByTestId('vms__drag-to-select-table_button_7297')
      .first(),
    exceptionalDateTrashButton: this.page
      .getByTestId('vms__drag-to-select-table_button_9069')
      .first(),
    addDateButton: this.page.getByTestId('vms__drag-to-select-table_button_98'),
    homeIcon: this.page.getByTestId('vms__main-navbar_link_26861'),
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
  async clickingOnMyAvailabilityMenuItem() {
    // await this.locators.popupCloseIcon.waitFor({ state: 'visible' });
    // await this.locators.popupCloseIcon.click();
    await this.locators.myAvailabilityMenu.waitFor({ state: 'visible' });
    await this.locators.myAvailabilityMenu.click();
  }

  async clickingOnAllDaySlab() {
    await this.locators.AllDaySlab.click();
  }

  async clickingOnSaveButton() {
    await this.locators.saveButton.click({ force: true });
  }

  async clickingOnUncheckAllDaySlab() {
    await this.locators.uncheckAllDaySlab.click();
  }

  async clickingOnPartialDaysSlab() {
    await this.locators.partialDaySlab1.click();
    await this.locators.partialDaySlab2.click();
  }

  async clickingOnExceptionalDateButtonAndSettingUp() {
    await this.locators.addExceptionaldateButton.click();
    const todayDateSpan = this.page.locator(
      "//button[contains(@class, 'today')]/span[contains(@class, 'text-info')]"
    );
    await todayDateSpan.first().click();

    await this.locators.addButtonOnExceptionaldate.click();
    await this.locators.exceptionalDateAllDaySlab.click();
    await this.locators.exceptionalDateSaveChangesButton.click();
    await this.page.waitForTimeout(5000);
    await this.locators.exceptionalDateTrashButton.click();
    await this.locators.exceptionalDateSaveChangesButton.click();
  }
}
