import { Page } from '@playwright/test';
import { ADDRGETNETWORKPARAMS } from 'dns';
export class OpportunitySchedulingDefaultsControlsPage {
  constructor(private page: Page) {}
  locators = {
    opportunityButton: this.page.getByRole('link', { name: 'Opportunities' }),
    showFiltersButton: this.page.getByTestId('vms__organization-event_button_1662'),
    selectOpportunity: this.page
      .locator('[data-testid^="vms__organization-event_table_"] tbody tr')
      .nth(4)
      .locator('a[data-testid^="vms__organization-event_link_"]'),
    opportunityNavbarLink: this.page.getByTestId('vms__main-navbar_link_33394'),
    controlsTab: this.page.getByRole('button', { name: /^Controls$/ }),
    schedulingDefaultsTab: this.page.locator('a:has-text("Scheduling Defaults")').first(),
    schedulingPageHeading: this.page.locator('h1:has-text("Scheduling Defaults")'),
    schedulingPageSubheading: this.page.locator(
      'p:has-text("Customize how your team interacts with the schedule.")'
    ),
    removeFromShiftToggleButton: this.page.locator(
      '[data-testid="vms__general-settings_input_59735"] + .setting-slider'
    ),
    statusText: this.page.locator('p.blm-light-grey-c.m-0.ng-binding'),
    considerAvailabilityWhenRosteringToggleButton: this.page.locator(
      '[data-testid="vms__general-settings_input_61381"] + .setting-slider'
    ),
    defaultShiftStateButton: this.page.getByTestId('vms__general-settings_button_64175'),
    draftShiftState: this.page.getByTestId('vms__general-settings_link_66596'),
    publishedShiftState: this.page.getByTestId('vms__general-settings_link_66127'),
    addDateButton: this.page.getByTestId('vms__general-settings_button_69061'),
    customDateAndTimeCheckbox: this.page.getByTestId(
      'vms__pre-schedule-confirmation-popup_input_914'
    ),
    calendarButton: this.page.getByTestId('vms__pre-schedule-confirmation-popup_button_2773'),
    selectedDateInCalendar: this.page.locator('.uib-datepicker-popup button.btn-info'),
    customizeReminderButton: this.page.getByTestId(
      'vms__pre-schedule-confirmation-popup_button_6639'
    ),
    customMessageTextArea: this.page.locator('textarea[ng-model="customizeReminder.message"]'),
    customReminderSaveButton: this.page.getByTestId(
      'vms__bulk-action-additional-message_button_1986'
    ),
    addDateSaveButton: this.page.getByTestId('vms__pre-schedule-confirmation-popup_button_13217'),
    addedDateLabel: this.page.getByTestId('vms__general-settings_link_69224').nth(0),
    deleteDateButton: this.page.getByTestId('vms__pre-schedule-confirmation-popup_button_12775'),
    deleteConfirmButton: this.page.getByTestId('vms__base-warning-popup_button_1190'),
    profileIcon: this.page.getByRole('button', { name: 'profile' }),
    logoutOption: this.page.getByRole('menuitem', { name: 'Log Out' }),
    openOpportunityLink: this.page
      .locator('[data-testid^="vms__organization-event_table_"] tbody tr')
      .nth(0)
      .locator('a[data-testid^="vms__organization-event_link_"]')
      .first(),
  };
  async clickOpportunitiesNavButton() {
    await this.page.waitForLoadState('domcontentloaded');
    await this.locators.opportunityButton.waitFor({ state: 'visible' });
    await this.locators.opportunityButton.click();
    await this.locators.showFiltersButton.waitFor({ state: 'visible' });
  }
  async clickOpportunityLink() {
    await this.page.waitForLoadState('domcontentloaded');
    await this.locators.selectOpportunity.waitFor({ state: 'visible' });
    await this.locators.selectOpportunity.click();
  }
  async clickControlsTab() {
    await this.locators.controlsTab.click();
  }
  async openSchedulingDefaultsTab() {
    await this.locators.schedulingDefaultsTab.waitFor({ state: 'visible' });
    await this.locators.schedulingDefaultsTab.click();
  }
  async updateRemoveFromShiftSettingToOnOff() {
    await this.locators.removeFromShiftToggleButton.click();
    await this.page.waitForLoadState('load');
  }
  async updateAvailabilityWhenRosteringSettingToOnOff() {
    await this.locators.considerAvailabilityWhenRosteringToggleButton.click();
    await this.page.waitForLoadState('load');
  }
  async updateDefaultShiftStateSettingToDraft() {
    await this.locators.defaultShiftStateButton.click();
    await this.locators.draftShiftState.waitFor({ state: 'visible' });
    await this.locators.draftShiftState.click();
  }

  async updateDefaultShiftStateSettingToPublished() {
    await this.locators.defaultShiftStateButton.click();
    await this.locators.publishedShiftState.waitFor({ state: 'visible' });
    await this.locators.publishedShiftState.click();
  }

  async openAddDateModal() {
    await this.locators.addDateButton.click();
    await this.locators.customDateAndTimeCheckbox.waitFor({ state: 'visible' });
  }

  // Finds the currently selected td.day.current.active. Reads its numeric text (e.g., “28”).
  // Locates the next index in the calendar table with a higher date number.
  // Confirms the class includes "future" before clicking.
  // If no suitable day is found, safely clicks the first future day (e.g., 1st of next month).

  async selectAppropriateDateInCalendar() {
    await this.locators.customDateAndTimeCheckbox.click();
    await this.locators.calendarButton.waitFor({ state: 'visible' });
    await this.locators.calendarButton.click();

    const calendarDropdown = this.page.locator('ul.dropdown-menu').filter({
      has: this.page.locator('table[data-testid^="vms__datetimepicker_table_"]'),
    });

    await calendarDropdown.first().waitFor({ state: 'visible', timeout: 15000 });

    const activeDay = calendarDropdown.locator('td.day.current.active');
    await activeDay.waitFor({ state: 'visible' });
    const currentText = (await activeDay.textContent())?.trim();
    const currentNumber = Number(currentText);

    const allDays = calendarDropdown.locator('td.day');
    const dayTexts = await allDays.allInnerTexts();

    let nextIndex = -1;
    for (let i = 0; i < dayTexts.length; i++) {
      const val = Number(dayTexts[i].trim());
      if (!isNaN(val) && val === currentNumber) {
        nextIndex = i + 1;
        break;
      }
    }

    if (nextIndex !== -1) {
      const nextDay = allDays.nth(nextIndex);
      const cls = await nextDay.getAttribute('class');
      if (cls && cls.includes('future')) {
        await nextDay.click();
        return;
      }
    }

    const firstFuture = calendarDropdown.locator('td.day.future').first();
    if (await firstFuture.count()) {
      await firstFuture.click();
    } else {
      await allDays.first().click();
    }
  }

  async addCustomizedReminder() {
    await this.locators.customizeReminderButton.click();
    await this.locators.customMessageTextArea.waitFor({ state: 'visible' });
    await this.locators.customMessageTextArea.fill('Custom Automation Reminder');
    await this.locators.customReminderSaveButton.click();
    await this.locators.addDateSaveButton.dblclick();
  }

  async deleteAddedReminder() {
    await this.locators.addedDateLabel.click();
    await this.locators.deleteDateButton.waitFor({ state: 'visible' });
    await this.locators.deleteDateButton.click();
    await this.locators.deleteConfirmButton.click();
  }

  async logoutOpportunity() {
    await this.locators.profileIcon.click();
    await this.locators.logoutOption.click();
    await this.page.waitForLoadState('load');
  }

  async openOpportunity() {
    await this.locators.openOpportunityLink.waitFor({ state: 'visible' });
    await this.locators.openOpportunityLink.click();
  }
}
