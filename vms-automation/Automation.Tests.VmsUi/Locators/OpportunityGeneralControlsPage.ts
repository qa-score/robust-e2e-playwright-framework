import { Locator, Page, expect } from '@playwright/test';
export class OpportunityGeneralControlsPage {
  constructor(private page: Page) {}
  locators = {
    opportunityButton: this.page.getByRole('link', { name: 'Opportunities' }),
    showFiltersButton: this.page.getByTestId('vms__organization-event_button_1662'),
    selectOpportunity: this.page
      .locator('[data-testid^="vms__organization-event_table_"] tbody tr')
      .nth(2)
      .locator('a[data-testid^="vms__organization-event_link_"]'),
    opportunityNavbarLink: this.page.getByTestId('vms__main-navbar_link_33394'),
    controlsTab: this.page.getByRole('button', { name: /^Controls$/ }),
    generalTab: this.page.getByRole('link', { name: 'General' }),
    generalPageHeading: this.page.getByRole('heading', { name: /^General Controls$/i, level: 1 }),
    generalPageDescription: this.page
      .locator('.col-md-12 p')
      .filter({ hasText: /Configure key settings for this Opportunity/i }),
    primaryManagerDropdown: this.page.getByTestId(
      'vms__event-manager-details-edit-popup_select_5067'
    ),
    timezoneDropdown: this.page.getByRole('combobox').nth(1),
    listbox: this.page.getByRole('listbox'),
    searchInput: this.page.getByRole('listbox').getByPlaceholder('Search...'),
    timezoneOptionByName: (name: string) =>
      this.page.getByRole('listbox').getByRole('option', { name }).nth(1),
    timezoneFirstOption: this.page.getByRole('listbox').getByRole('option').first(),
    opportunityDateSaveButton: this.page.getByTestId('vms__save-opp-date_1514'),
    startDateLabel: this.page.getByTestId('vms__master-opportunity-details-popup_input_11206'),
    endDateLabel: this.page.getByTestId('vms__master-opportunity-details-popup_input_12574'),
    startDatePicker: this.page.getByTestId('vms__master-opportunity-details-popup_button_12469'),
    endDatePicker: this.page.getByTestId('vms__master-opportunity-details-popup_button_13864'),
    dayButton: (day: number) =>
      this.page
        .locator('.uib-datepicker-popup-wrap, .uib-datepicker-popup')
        .getByRole('button', { name: String(day) })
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
    await this.locators.generalTab.waitFor({ state: 'visible' });
    await this.locators.generalTab.click();
  }

  async selectPrimaryManager(): Promise<{
    selectedManager: string;
  }> {
    await this.locators.primaryManagerDropdown.waitFor({ state: 'attached' });
    const managerOption = this.locators.primaryManagerDropdown.locator('option').first();
    const firstManagerLabel = (await managerOption.textContent())!.trim();
    const firstManagerValue = (await managerOption.getAttribute('value'))!;
    await this.locators.primaryManagerDropdown.selectOption(firstManagerValue);
    await this.page.waitForLoadState('load');
    return {
      selectedManager: firstManagerLabel,
    };
  }

  async selectTimezone(timezone = 'Canada/Eastern'): Promise<{
    selectedTimezone: string;
  }> {
    await this.locators.timezoneDropdown.click();
    await this.locators.searchInput.waitFor({ state: 'visible' });
    await this.locators.searchInput.fill(timezone);

    const timezoneOption = this.locators.timezoneOptionByName(timezone);
    const timezoneLabel = (await timezoneOption.textContent())!.trim();

    await timezoneOption.click();
    await this.page.waitForLoadState('load');

    return { selectedTimezone: timezoneLabel };
  }

  async editOpportunityDates(openPickerBtn: Locator, input: Locator) {
    const oldValue = (await input.inputValue()).trim(); // e.g. "2023-03-25"
    const [, , dd] = oldValue.split('-');
    const day = parseInt(dd, 10);

    // choose a safe neighbor day
    const targetDay = day === 1 ? 2 : day === 31 ? 30 : day + 1;

    await openPickerBtn.click();
    await this.locators.dayButton(targetDay).click();

    // wait for input to reflect the new date
    await expect(input).not.toHaveValue(oldValue);
    const newValue = (await input.inputValue()).trim();
    console.log(newValue);
    await this.page.waitForLoadState('load');
  }
}
