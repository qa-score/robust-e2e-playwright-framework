import { Page, expect } from '@playwright/test';

export class HoursComponent {
  constructor(private page: Page) {}

  locators = {
    myHoursvolunteer: this.page.getByTestId('vms__main-navbar_link_3516'),
    downloadHoursreport: this.page.locator(
      "//button[@class='btn btn-sm default-secondary-box-btn ng-binding ng-isolate-scope']"
    ),
    addWorkedhours: this.page.getByTestId('vms__service-time-view_button_627'),
    addHoursselectorg: this.page.getByTestId('vms__ServiceTimePopupView_button_720'),
    selectOrgoption: this.page.getByTestId('vms__ServiceTimePopupView_link_1838').nth(1),
    selectAnOppurtunity: this.page.getByTestId('vms__ServiceTimePopupView_button_2384'),
    oppoutunityOption: this.page.getByTestId('vms__ServiceTimePopupView_link_3587').nth(8),
    selectADateCalender: this.page.locator("//label[text()='Date']/following::i[1]"),
    addHoursInput: this.page.locator("//label[text()='Hours']/following::input[1]"),
    addMinutesInput: this.page.locator("//label[text()='Minutes']/following::input[1]"),
    addAdditionalNotes: this.page.locator(
      "//label[text()='Additional Notes / Comments']/following::textarea"
    ),
    submitHoursButton: this.page.locator('//button[@ng-click="submit()"]'),
    addedHours: this.page.locator('(//span[@ng-if="entry.totalTime >= 60000"])[1]'),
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

  async navigatetoMyhours() {
    await this.page.waitForLoadState('load');
    await this.locators.myHoursvolunteer.waitFor({ state: 'visible' });
    await this.locators.myHoursvolunteer.click();
  }

  async downloadReport(): Promise<{
    fileName: string;
  }> {
    await expect(this.locators.downloadHoursreport).toBeVisible();
    const [download] = await Promise.all([
      this.page.waitForEvent('download'),
      this.locators.downloadHoursreport.click(),
    ]);

    const suggestedFilename = download.suggestedFilename();
    return {
      fileName: suggestedFilename ?? '',
    };
  }

  private getCurrentDate(): string {
    const today = new Date();
    return today.getDate().toString().padStart(2, '0');
  }

  async addWorkedhours(): Promise<{
    hoursAdded: string;
    minutesAdded: string;
  }> {
    const hours = '4';
    const Minutes = '45';
    const date = this.getCurrentDate();
    await this.locators.addWorkedhours.waitFor({ state: 'visible' });
    await this.locators.addWorkedhours.click();
    await this.locators.addHoursselectorg.click();
    await this.locators.selectOrgoption.click();
    await this.locators.selectAnOppurtunity.click();
    await this.locators.oppoutunityOption.click();
    await this.locators.selectADateCalender.click();
    await this.page.locator(`(//span[text()="${date}"])[1]`).click();
    await this.locators.addHoursInput.fill(hours);
    await this.locators.addMinutesInput.fill(Minutes);
    await this.locators.addAdditionalNotes.fill('Testing Additional Notes');
    await this.locators.submitHoursButton.click();
    return {
      hoursAdded: hours,
      minutesAdded: Minutes,
    };
  }
}
