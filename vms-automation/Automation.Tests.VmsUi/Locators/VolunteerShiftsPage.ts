import { Locator, Page, expect } from '@playwright/test';

export class VolunteerShiftsComponent {
  constructor(private page: Page) {}
  get myShiftsvolunteer(): Locator {
    return this.page.locator("//i[@ng-class=\"{'active': mainNavbar.isTabSelected('shifts')}\"]");
  }
  get searchShifts(): Locator {
    return this.page.getByRole('textbox', { name: 'Search Keywords' });
  }
  get myShifttype(): Locator {
    return this.page.locator(
      "(//button[@class='btn btn-default dropdown-toggle form-control grey-c'])[3]"
    );
  }
  get upcomingShiftoption(): Locator {
    return this.page.getByTestId('vms__my-shifts-filters_button_4897').first();
  }
  get upcomingShiftsButton(): Locator {
    return this.page.getByTestId('vms__my-shifts-filters_link_6811').first();
  }

  searchField = this.page.getByPlaceholder('Search Keywords');
  clearIcon = this.searchField
    .locator('xpath=following::i[contains(@class,"fa-times") and contains(@class,"searchPPX")][1]')
    .first();
  get closeIcon1(): Locator {
    return this.clearIcon;
  }
  get showAllShiftsButton(): Locator {
    return this.page.getByTestId('vms__my-shifts-filters_button_18028');
  }
  get closeButton(): Locator {
    return this.page.getByTestId('vms__lcc-element-view_button_23939');
  }
  get myShiftview(): Locator {
    return this.page.locator(
      "(//button[@class='btn btn-default dropdown-toggle form-control grey-c'])[4]"
    );
  }
  get homeIcon(): Locator {
    return this.page.getByTestId('vms__main-navbar_link_26861');
  }
  get volunteerHover(): Locator {
    return this.page.locator('.shift-role-card-bottom').first();
  }
  get clickOndetailsbutton(): Locator {
    return this.page.getByRole('button', { name: 'Details' });
  }
  get hoverOvertrash(): Locator {
    return this.page.locator('.shift-role-card-bottom').first();
  }
  get shiftCard(): Locator {
    return this.page.locator('.shift-role-card', { hasText: 'Checkin Administrator' }).first();
  }
  get clickOntrashbutton(): Locator {
    return this.page.getByTestId('vms__lcc-card-view_button_16645');
  }
  get clickOnokbutton(): Locator {
    return this.page.locator("//button[text()='Ok']");
  }
  get emailScheduleBtn(): Locator {
    return this.page.getByRole('button', {
      name: 'Email Myself This Schedule',
    });
  }
  get emailSendBtn(): Locator {
    return this.page.locator("//button[@ng-click='confirm()']");
  }
  get successToastmsg(): Locator {
    return this.page.locator('div.toast-message');
  }
  get confirmShiftbtn(): Locator {
    return this.page.locator(
      '[ng-click="elClicked(item, \'confirm\'); $event.stopPropagation();"]'
    );
  }
  get myOpportunitiesvolunteer(): Locator {
    return this.page.locator('[data-cy="main_nav_my_events"]');
  }
  get myOppocard(): Locator {
    return this.page.locator('(//h3)[2]');
  }
  get Opportunity(): Locator {
    return this.page.locator(
      "//body/div[@id='mainApplicationContainer']/ng-view[@class='view-animate ng-scope']/div[@class='ng-scope']/div[@class='ng-scope']/div[@class='row main-page-row']/div[@ng-show='!isCreateEventsOrgsLoading']/div[@id='myEventsView']/div[2]"
    );
  }
  get ScheduleShifts(): Locator {
    return this.page.locator("//li[@popover-title='Schedule']");
  }
  get addShift(): Locator {
    return this.page.locator(
      "//button[@class='btn btn-success btn-sm small-than-700-width']//div[@class='three-section-button']"
    );
  }
  get shiftTitle(): Locator {
    return this.page.locator("//input[@id='shiftTitle']");
  }
  get shiftDatecalendar(): Locator {
    return this.page.locator("//button[@ng-click='openCalendar()']");
  }
  private getCurrentDate(): string {
    const today = new Date();
    return today.getDate().toString().padStart(2, '0');
  }
  private getFutureDate(daysToAdd: number): string {
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + daysToAdd);
    return futureDate.getDate().toString();
  }

  get shiftStartdate(): Locator {
    const date = this.getFutureDate(1);
    return this.page.locator(`(//span[text()="${date}"])[1]`);
  }
  get ShiftRole(): Locator {
    return this.page.locator('//button[@ng-click="addRole()"]');
  }

  get ShiftTag(): Locator {
    return this.page.locator('//button[@ng-click="addTags()"]');
  }
  get selectShiftrole(): Locator {
    return this.page.locator("//th[text()='Roles']/following::input[5]");
  }
  get addRole(): Locator {
    return this.page.locator("//button[@ng-click='role.save()'and contains(text(), 'Add')]");
  }
  get Openvolunteer(): Locator {
    return this.page.locator("//button[@ng-click='role.save()'and contains(text(), 'Add')]");
  }
  get doneShift(): Locator {
    return this.page.locator("//button[normalize-space()='Done']");
  }

  get searchRole(): Locator {
    return this.page.locator('//input[@placeholder="Search by Name"]');
  }
  get volunteerTab(): Locator {
    return this.page.locator('//i[@class="fa fa-eye grey-c-disabled ng-scope"]');
  }
  get roosterMode(): Locator {
    return this.page.locator("(//i[text()='Roster Mode™'])[1]");
  }
  get radioButtonAllVolunteers(): Locator {
    return this.page.locator('(//input[@type="radio"])[4]');
  }

  get markEmeryTest(): Locator {
    return this.page
      .getByRole('row', { name: 'MarkEmery Test  Best Match!' })
      .getByRole('checkbox');
  }

  get addToShift(): Locator {
    return this.page.getByRole('button', { name: 'Add to Shift' });
  }

  get CheckboxAll(): Locator {
    return this.page.locator('//button[@type="button"]//i[1]//input[1]');
  }

  get subCheckboxAll(): Locator {
    return this.page.locator('.standard-action-item-blm:nth-child(1) .ng-hide-add > .clickable');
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

  async navigatetoMyshifts() {
    await this.myShiftsvolunteer.click();
    await this.upcomingShiftoption.waitFor({ state: 'visible' });
  }

  async changeShifttype() {
    await this.upcomingShiftoption.click();
    await this.upcomingShiftsButton.click();
  }

  async myShiftssearch() {
    const keyword = 'Test';
    await this.searchShifts.fill(keyword);
  }

  async clearSearch() {
    await this.closeIcon1.click();
  }

  async closeModal() {
    await this.closeButton.click();
  }

  async clickOndetails() {
    await this.volunteerHover.waitFor({ state: 'visible' });
    await this.volunteerHover.hover();
    await this.clickOndetailsbutton.click();
  }

  async removeFromShift() {
    const shiftCardButton = this.shiftCard;
    await shiftCardButton.waitFor({ state: 'visible' });
    await shiftCardButton.hover();
    const removeButton = this.clickOntrashbutton.nth(0);
    await expect(removeButton).toBeVisible();
    await removeButton.hover();
    const tooltip = this.page.getByText(
      'You are not permitted to change scheduled Shifts. Please contact your Manager'
    );
    await expect(tooltip).toBeVisible();
  }

  async emailMyselfschedule() {
    await expect(this.emailScheduleBtn).toBeVisible();
    await this.emailScheduleBtn.click();
    await this.emailSendBtn.click();
    const toastmsg = this.successToastmsg;
    const toastText = await this.successToastmsg.textContent();
    await toastmsg.waitFor({ state: 'visible', timeout: 5000 });
    expect(toastText?.trim()).toBe('Your schedule has been emailed to you.');
  }
}
