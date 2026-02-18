import { Page, expect } from '@playwright/test';

export class OrganizationManagerGeneralSettingsComponent {
  constructor(private page: Page) {}

  locators = {
    myOrganizationMenu: this.page.getByTestId('vms__main-navbar_link_1909'),
    organizationCard: this.page.locator('[data-cy="organization_card"]', {
      hasText: 'TestBench UI Automation 01',
    }),
    controlsTab: this.page.getByRole('button', { name: 'Controls' }),
    generalSettingsTab: this.page.getByRole('link', { name: 'General' }),
    activeContributionStatus: this.page
      .getByRole('heading', { name: 'Active Contribution Status' })
      .first(),
    valueOfHours: this.page.locator('//h3[normalize-space()="Value of Hours"]'),
    valueOfHoursAdvancedSettings: this.page.getByTestId('vms__org-contribution-settings_link_4669'),
    valueOfACSMonths: this.page.locator('#activeStatusValue'),
    saveValueOfACSMonths: this.page.locator(
      '(//button[@class="btn white-c ng-binding btn-init-green"])[1]'
    ),
    changeDefaultValueforOneHour: this.page.locator('(//input[@id="defaultValueForHour"])[1]'),
    saveDefaultValueforOneHour: this.page.getByRole('button', { name: 'Save' }).nth(1),
    currencyChangeDropdown: this.page.getByTestId('vms__org-contribution-settings_button_5969'),
    currencySelect: this.page.getByTestId('vms__org-contribution-settings_link_7160').nth(0),
    addEditValues: this.page.locator('(//button[normalize-space()="Add/Edit Values"])[1]'),
    setFirstValueDate: this.page.locator(
      '(//button[@class="btn default-secondary-box-btn blue-bc-0099cc-hover"])[1]'
    ),
    setFirstValueHoursWorked: this.page
      .getByTestId('vms__create-edit-monetary-value-timeline-popup_input_2883')
      .first(),
    AddEditValuesSaveButton: this.page.getByRole('dialog').getByRole('button', { name: 'Save' }),
    addAnotherValue: this.page.getByRole('button', {
      name: 'Add Another (Timeline & Value)',
    }),
    setSecondValueDate: this.page.locator('(//button[@type="button"])[3]'),
    setSecondValueHoursWorked: this.page.getByPlaceholder('0').nth(1),
    deleteSecondValues: this.page.locator('#inputValue').getByRole('button').nth(3),
    peoplesTab: this.page.getByRole('button', { name: 'People' }),
    org1Link: this.page.getByTestId('organization-picker-item-2252'),
    switchOrg: this.page.getByRole('button', { name: 'Switch Organization (2)' }),
    org2Link: this.page.getByTestId('organization-picker-item-2253'),
    volunteersTab: this.page
      .getByTestId('admin-layout-drawer')
      .getByRole('link', { name: 'Volunteers', exact: true }),
    columnsToDisplay: this.page.locator(
      '(//button[@uib-tooltip="Select the columns you want to display and hide."])[1]'
    ),
    showHideColumnsHeader: this.page.locator('h2.text-center', {
      hasText: 'Show/Hide Columns',
    }),
    lifetimeValueofHours: this.page
      .locator('li')
      .filter({ hasText: 'Lifetime Hours Worked' })
      .getByRole('checkbox'),
    activeContributionStatusVolunteer: this.page
      .getByRole('dialog')
      .locator('span')
      .filter({ hasText: 'Active Contribution Status' })
      .getByRole('checkbox'),
    applyButton: this.page.locator('(//button[normalize-space()="Apply"])[1]'),
    volunteerProfile: this.page.locator('(//div[@ng-click="viewVolunteerProfile(item)"])[1]'),
    givingSummaryTab: this.page.locator('//a[contains(text(),"Giving Summary")]'),
    viewReportsAndImports: this.page.getByRole('link', { name: 'Reports' }),
    closeModalButton: this.page.getByTestId('vms__organization-staff-modal-new_button_8225'),
    filterButton: this.page.getByTestId('vms__organization-report_button_867'),
    downloadHoursWorkedByVolunteer: this.page
      .getByTestId('vms__organization-report_button_11423')
      .nth(0),
    downloadValueOfHoursWorkedByVolunteer: this.page
      .getByTestId('vms__organization-report_button_11423')
      .nth(1),
    downloadHoursWorkedLeaderboardByVolunteer: this.page
      .getByTestId('vms__organization-report_button_11423')
      .nth(2),
    downloadHoursWorkedByVolunteerMidLevelReport: this.page
      .getByTestId('vms__organization-report_button_11423')
      .nth(3),
    downloadHoursWorkedByVolunteerDeepLevelLogs: this.page
      .getByTestId('vms__organization-report_button_11423')
      .nth(4),
    downloadGeneralCheckInCheckOutByVolunteerDeepLevelLogs: this.page.getByTestId(
      'vms__organization-report_button_12374'
    ),
    downloadShiftCheckInCheckOutByVolunteerDeepLevelLogs: this.page.getByTestId(
      'vms__organization-report_button_13371'
    ),
    downloadFirstTimeContributionsHighLevelSummaryReport: this.page
      .getByTestId('vms__organization-report_button_11423')
      .nth(5),
    downloadActiveContributionStatusDeepLevelLogs: this.page
      .getByTestId('vms__organization-report_button_11423')
      .nth(6),
    downloadTagAssignmentsHighLevelSummaryReport: this.page.getByTestId(
      'vms__organization-report_button_15868'
    ),
    downloadVolunteerWithTagsMidLevelReport: this.page.getByTestId(
      'vms__organization-report_button_17201'
    ),
    downloadOpportunitiesWithTagsMidLevelReport: this.page.getByTestId(
      'vms__organization-report_button_18535'
    ),
    downloadShiftswithTagsMidLevelReport: this.page.getByTestId(
      'vms__organization-report_button_19884'
    ),
    downloadAvailabilityByVolunteerMidLevelReport: this.page.getByTestId(
      'vms__organization-report_button_22100'
    ),
    downloadSentEmailCommunicationsMidLevelReport: this.page.getByTestId(
      'vms__organization-report_button_24428'
    ),
    downloadSentEmailCommunicationsDeepLevelLogs: this.page.getByTestId(
      'vms__organization-report_button_25771'
    ),
    valueOfHoursToggleButton: this.page.locator('(//span[@class="setting-slider"])[1]'),
    newUpdateModalElement: this.page.locator('#pendo-guide-container'),
    newUpdateModalCloseButton: this.page
      .locator('#pendo-guide-container')
      .locator('button[aria-label="Close"]'),
    homeIcon: this.page.getByTestId('vms__main-navbar_link_26861'),
    closeIcon: this.page.getByTestId('vms__show-hide-columns-modal_button_93'),
  };

  async navigateToGeneralSettingsTab() {
    await this.page.waitForLoadState('domcontentloaded');
    await this.locators.controlsTab.waitFor({ state: 'visible' });
    await this.locators.controlsTab.click();
    await this.locators.generalSettingsTab.waitFor({ state: 'visible' });
    await this.locators.generalSettingsTab.click();
    await this.locators.activeContributionStatus.waitFor({ state: 'visible' });
  }

  async switchOrg() {
    await this.locators.switchOrg.click();
    await this.locators.org1Link.waitFor({ state: 'visible' });
    await this.locators.org1Link.click();
  }
  async navigateToReportsAndImportsTab() {
    await this.page.waitForLoadState('domcontentloaded');
    await this.locators.viewReportsAndImports.waitFor({ state: 'visible' });
    await this.locators.viewReportsAndImports.click();
  }

  async closeModal() {
    await this.locators.closeModalButton.click();
  }

  async randomDigit(length: number): Promise<string> {
    return Math.random()
      .toString()
      .slice(2, 2 + length);
  }

  async changeValueOfACSMonthsandClickOnSave() {
    const digitString = await this.randomDigit(2);
    await this.locators.valueOfACSMonths.clear();
    await this.locators.valueOfACSMonths.fill(digitString);
    await this.locators.saveValueOfACSMonths.click();
  }

  async changeValueOfHoursandClickOnSave() {
    await this.locators.valueOfHoursAdvancedSettings.click();
    const digitString = await this.randomDigit(2);
    await this.locators.changeDefaultValueforOneHour.clear();
    await this.locators.changeDefaultValueforOneHour.fill(digitString);
    await this.locators.saveDefaultValueforOneHour.click();
  }

  async changeCurrency() {
    //await this.locators.valueOfHoursAdvancedSettings.click();
    await this.locators.currencyChangeDropdown.click();
    await this.locators.currencySelect.click();
  }

  private getFutureDate(daysToAdd: number): string {
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + daysToAdd);
    return futureDate.getDate().toString();
  }

  async AddEditValues() {
    //await this.locators.valueOfHoursAdvancedSettings.click();
    await this.locators.addEditValues.click();
    await this.locators.setFirstValueDate.click();
    const SetDate = this.getFutureDate(1);
    if (SetDate.length === 1) {
      await this.page
        .locator(`(//span[@class='ng-binding'][normalize-space()="0${SetDate}"])[1]`)
        .click();
    } else {
      await this.page
        .locator(`(//span[@class='ng-binding'][normalize-space()="${SetDate}"])[1]`)
        .click();
    }
    const digitString = await this.randomDigit(1);
    await this.locators.setFirstValueHoursWorked.clear();
    await this.locators.setFirstValueHoursWorked.fill(digitString);
    await this.locators.addAnotherValue.click();
    await this.locators.setSecondValueDate.click();
    const SetAnotherDate = this.getFutureDate(2);
    if (parseInt(SetAnotherDate) < 10) {
      await this.page
        .locator(`(//span[@class='ng-binding'][normalize-space()="0${SetAnotherDate}"])[1]`)
        .click();
    } else {
      await this.page
        .locator(`(//span[@class='ng-binding'][normalize-space()="${SetAnotherDate}"])[1]`)
        .click();
    }

    const SetAnotherDigit = await this.randomDigit(1);
    await this.locators.setSecondValueHoursWorked.clear();
    await this.locators.setSecondValueHoursWorked.fill(SetAnotherDigit);
    await this.locators.AddEditValuesSaveButton.click();
    await this.locators.addEditValues.click();
    await this.locators.deleteSecondValues.click();
    await this.locators.AddEditValuesSaveButton.click();
  }

  async VolunteersListViewValueofHoursandACSData() {
    await this.locators.switchOrg.click();
    await this.locators.org2Link.waitFor({ state: 'visible' });
    await this.locators.org2Link.click();
    await this.page.waitForLoadState('domcontentloaded');
    await this.locators.peoplesTab.waitFor({ state: 'visible' });
    await this.locators.peoplesTab.click();
    await this.locators.volunteersTab.waitFor({ state: 'visible' });
    await this.locators.volunteersTab.click();
    await this.locators.columnsToDisplay.click();
    await this.locators.showHideColumnsHeader.waitFor({ state: 'visible' });
    const valueOfHoursCheckbox = this.locators.lifetimeValueofHours;
    await valueOfHoursCheckbox.scrollIntoViewIfNeeded();
    await expect(valueOfHoursCheckbox).toBeVisible();
    await expect(valueOfHoursCheckbox).toBeEnabled();

    if (!(await valueOfHoursCheckbox.isChecked())) {
      await valueOfHoursCheckbox.click({ force: true });
      await expect(valueOfHoursCheckbox).toBeChecked({ timeout: 8000 });
    }
    const acsCheckbox = this.locators.activeContributionStatusVolunteer;
    await acsCheckbox.scrollIntoViewIfNeeded();
    await expect(acsCheckbox).toBeVisible();
    await expect(acsCheckbox).toBeEnabled();

    if (!(await acsCheckbox.isChecked())) {
      await acsCheckbox.click({ force: true });
      await expect(acsCheckbox).toBeChecked({ timeout: 8000 });
    }
    await this.locators.applyButton.click();
    await this.locators.volunteerProfile.waitFor({ state: 'visible' });
  }

  async closeHoursModal() {
    await this.locators.closeIcon.click();
  }

  async VolunteerProfileViewGivingSummaryTab() {
    // await this.locators.peoplesTab.waitFor({ state: 'visible' });
    // await this.locators.peoplesTab.click();
    await this.locators.volunteersTab.waitFor({ state: 'visible' });
    await this.locators.volunteersTab.click();
    await this.locators.volunteerProfile.waitFor({ state: 'visible' });
    await this.locators.volunteerProfile.click();
    await this.page.waitForTimeout(10000);
    await expect(this.locators.givingSummaryTab).toHaveText('Giving Summary ');
  }

  async ReportsAndImportsAndDownloadReports() {
    await expect(this.locators.downloadHoursWorkedByVolunteer).toBeVisible();
    const [download] = await Promise.all([
      this.page.waitForEvent('download'),
      this.locators.downloadHoursWorkedByVolunteer.click(),
    ]);

    const suggestedFilename = download.suggestedFilename();
    expect(suggestedFilename).toBe('HighLevel_HoursWorked_ByVolunteer_Total.csv');
    await expect(this.locators.downloadHoursWorkedLeaderboardByVolunteer).toBeVisible();
    const [downloadHoursWorkedLeaderboard] = await Promise.all([
      this.page.waitForEvent('download'),
      this.locators.downloadHoursWorkedLeaderboardByVolunteer.click(),
    ]);

    const suggestedFilenameLeaderBoard = downloadHoursWorkedLeaderboard.suggestedFilename();
    expect(suggestedFilenameLeaderBoard).toBe(
      'HighLevel_HoursWorked_Leaderboard_ByVolunteer_AllVolunteers_Total(all-time!).csv'
    );
    await expect(this.locators.downloadHoursWorkedByVolunteerMidLevelReport).toBeVisible();
    const [downloadInstanceHoursWorkedByVolunteerMidLevelReport] = await Promise.all([
      this.page.waitForEvent('download'),
      this.locators.downloadHoursWorkedByVolunteerMidLevelReport.click(),
    ]);

    const suggestedFilenameVolunteerMidLevelReport =
      downloadInstanceHoursWorkedByVolunteerMidLevelReport.suggestedFilename();
    expect(suggestedFilenameVolunteerMidLevelReport).toBe('MidLevel_HoursWorked_ByVolunteer.csv');
    await expect(this.locators.downloadHoursWorkedByVolunteerDeepLevelLogs).toBeVisible();
    const [downloadInstanceHoursWorkedByVolunteerDeepLevelLogs] = await Promise.all([
      this.page.waitForEvent('download'),
      this.locators.downloadHoursWorkedByVolunteerDeepLevelLogs.click(),
    ]);

    const suggestedFilenameVolunteerDeepLevelLogs =
      downloadInstanceHoursWorkedByVolunteerDeepLevelLogs.suggestedFilename();
    expect(suggestedFilenameVolunteerDeepLevelLogs).toBe('DeepLevel_HoursWorked_ByVolunteer.csv');

    await expect(
      this.locators.downloadGeneralCheckInCheckOutByVolunteerDeepLevelLogs
    ).toBeVisible();
    const [downloadInstanceCheckInCheckOutHoursWorkedByVolunteerDeepLevelLogs] = await Promise.all([
      this.page.waitForEvent('download'),
      this.locators.downloadGeneralCheckInCheckOutByVolunteerDeepLevelLogs.click(),
    ]);

    const suggestedFilenameCheckInCheckOutVolunteerDeepLevelLogs =
      downloadInstanceCheckInCheckOutHoursWorkedByVolunteerDeepLevelLogs.suggestedFilename();
    expect(suggestedFilenameCheckInCheckOutVolunteerDeepLevelLogs).toBe(
      'DeepLevel_GeneralCheck-inout_ByVolunteer.csv'
    );
    await expect(this.locators.downloadShiftCheckInCheckOutByVolunteerDeepLevelLogs).toBeVisible();
    const [downloadInstanceShiftCheckInCheckOutSummaryReport] = await Promise.all([
      this.page.waitForEvent('download'),
      this.locators.downloadShiftCheckInCheckOutByVolunteerDeepLevelLogs.click(),
    ]);

    const suggestedFilenameShiftCheckInCheckOutSummaryReport =
      downloadInstanceShiftCheckInCheckOutSummaryReport.suggestedFilename();
    expect(suggestedFilenameShiftCheckInCheckOutSummaryReport).toBe(
      'DeepLevel_ShiftCheck-inout_ByVolunteer.csv'
    );
  }

  async GeneralSettingsSwitchToggleOffForValueOfHours() {
    await this.locators.valueOfHoursToggleButton.click();
    await this.locators.viewReportsAndImports.click();
  }
}
