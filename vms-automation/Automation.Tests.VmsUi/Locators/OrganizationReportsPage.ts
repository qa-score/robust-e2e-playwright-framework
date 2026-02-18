import { Page, expect } from '@playwright/test';
import { readCsvFromDownload } from '../HelperMethods/Helper';

export class OrganizationReportsComponent {
  constructor(private page: Page) {}

  locators = {
    reportsTabButton: this.page.getByRole('link', { name: 'Reports' }),
    reportsTabNavbarLink: this.page.getByTestId('vms__main-navbar_link_30017'),
    clickOpportunityFilter: this.page.getByTestId('vms__organization-report_link_2030'),
    includeOpportunityRadioButton: this.page.getByTestId('vms__filter-options-popup_input_6294'),
    searchField: this.page.locator('[data-cy="search_input_name"]').first(),
    opportunityCheckbox: this.page.getByTestId('vms__filter-options-popup_input_9530'),
    opportunityNameLabel: this.page
      .locator('span.ng-binding')
      .filter({ hasText: 'Automation Opportunities' })
      .first(),
    filterButton: this.page.getByTestId('vms__filter-options-popup_button_40040'),
    clearFiltersButton: this.page.getByTestId('vms__organization-report_button_867'),
    appliedFilterIcon: this.page.locator('div.ii-sm.ii-filter-enabled-stale-blm'),
    clickDateFilter: this.page.getByTestId('vms__organization-report_link_2702'),
    isOnFilterDateRadioButton: this.page.getByTestId('vms__filter-options-popup_input_6294'),
    schedulesByDateDownloadButton: this.page.getByTestId('vms__organization-report_button_5041'),
    scheduleGapReportDownloadButton: this.page.getByTestId('vms__organization-report_button_6484'),
    highLevelDownloadButton: this.page.getByTestId('vms__organization-report_button_11423'),
    deepLevelGeneralCheckInByVolunteerDownloadButton: this.page.getByTestId(
      'vms__organization-report_button_12374'
    ),
    deepLevelShiftCheckInByVolunteerDownloadButton: this.page.getByTestId(
      'vms__organization-report_button_13371'
    ),
    highLevelTagAssignmentDownloadButton: this.page.getByTestId(
      'vms__organization-report_button_15868'
    ),
    midLevelVolunteerWithTagsDownloadButton: this.page.getByTestId(
      'vms__organization-report_button_17201'
    ),
    midLevelOpportunitiesWithTagsDownloadButton: this.page.getByTestId(
      'vms__organization-report_button_18535'
    ),
    midLevelShiftsWithTagsDownloadButton: this.page.getByTestId(
      'vms__organization-report_button_19884'
    ),
    midLevelAvailabilityByVolunteerDownloadButton: this.page.getByTestId(
      'vms__organization-report_button_22100'
    ),
    midLevelSentEmailCommunicationsDownloadButton: this.page.getByTestId(
      'vms__organization-report_button_24428'
    ),
    deepLevelSentEmailCommunicationsDownloadButton: this.page.getByTestId(
      'vms__organization-report_button_25771'
    ),
  };

  async navigateToReportsTab() {
    await this.locators.reportsTabButton.click();
  }

  async applyOpportunityFilter(): Promise<{
    clickedOpportunityName: string;
  }> {
    await this.locators.clickOpportunityFilter.waitFor({ state: 'visible' });
    await this.locators.clickOpportunityFilter.click();

    await this.locators.includeOpportunityRadioButton.first().click();
    await this.locators.searchField.fill('automation');
    const checkbox = this.locators.opportunityCheckbox.first();
    await checkbox.waitFor({ state: 'visible' });

    // ✅ Read text RELATIVE to checkbox
    const label = checkbox.locator('xpath=following-sibling::span');
    await expect(label).toBeVisible();

    const checkboxText = (await label.innerText()).trim();

    await checkbox.click();
    await this.locators.filterButton.click();

    return {
      clickedOpportunityName: checkboxText,
    };
  }

  async downloadSchedulesByDateReportForFilters() {
    const [download] = await Promise.all([
      this.page.waitForEvent('download'),
      this.locators.schedulesByDateDownloadButton.click(),
    ]);
    return readCsvFromDownload(download); // { filename, headers, rows, raw }
  }

  async clearFilters() {
    await this.locators.clearFiltersButton.click();
  }

  async applyDateFilter() {
    await this.locators.clickDateFilter.click();
    await this.locators.isOnFilterDateRadioButton.first().click();
    await this.locators.filterButton.click();
  }

  async downloadSchedulesByDateReport(): Promise<{
    scheduleByDatefileName: string;
  }> {
    const [download] = await Promise.all([
      this.page.waitForEvent('download'),
      this.locators.schedulesByDateDownloadButton.click(),
    ]);

    const suggestedFilename = download.suggestedFilename();
    return {
      scheduleByDatefileName: suggestedFilename?.trim() || '',
    };
  }

  async downloadScheduleGapReport(): Promise<{
    scheduleGapReportfileName: string;
  }> {
    const [download] = await Promise.all([
      this.page.waitForEvent('download'),
      this.locators.scheduleGapReportDownloadButton.click(),
    ]);

    const suggestedFilename = download.suggestedFilename();
    return {
      scheduleGapReportfileName: suggestedFilename?.trim() || '',
    };
  }

  async downloadHighLevelHoursWorkedByVolunteerReport(): Promise<{
    highLevelHoursWorkedReportfileName: string;
  }> {
    const [download] = await Promise.all([
      this.page.waitForEvent('download'),
      this.locators.highLevelDownloadButton.nth(0).click(),
    ]);

    const suggestedFilename = download.suggestedFilename();
    return {
      highLevelHoursWorkedReportfileName: suggestedFilename?.trim() || '',
    };
  }

  async downloadHighLevelValueOfHoursWorkedByVolunteerReport(): Promise<{
    highLevelValueOfHoursWorkedReportfileName: string;
  }> {
    const [download] = await Promise.all([
      this.page.waitForEvent('download'),
      this.locators.highLevelDownloadButton.nth(1).click(),
    ]);

    const suggestedFilename = download.suggestedFilename();
    return {
      highLevelValueOfHoursWorkedReportfileName: suggestedFilename?.trim() || '',
    };
  }

  async downloadHighLevelHoursWorkedLeaderboardReport(): Promise<{
    highLevelHoursWorkedLeaderboardReportfileName: string;
  }> {
    const [download] = await Promise.all([
      this.page.waitForEvent('download'),
      this.locators.highLevelDownloadButton.nth(2).click(),
    ]);

    const suggestedFilename = download.suggestedFilename();
    return {
      highLevelHoursWorkedLeaderboardReportfileName: suggestedFilename?.trim() || '',
    };
  }

  async downloadMidLevelHoursWorkedByVolunteerReport(): Promise<{
    midLevelHoursWorkedByVolunteerReportfileName: string;
  }> {
    const [download] = await Promise.all([
      this.page.waitForEvent('download'),
      this.locators.highLevelDownloadButton.nth(3).click(),
    ]);

    const suggestedFilename = download.suggestedFilename();
    return {
      midLevelHoursWorkedByVolunteerReportfileName: suggestedFilename?.trim() || '',
    };
  }

  async downloadDeepLevelHoursWorkedByVolunteerReport(): Promise<{
    deepLevelHoursWorkedByVolunteerReportfileName: string;
  }> {
    const [download] = await Promise.all([
      this.page.waitForEvent('download'),
      this.locators.highLevelDownloadButton.nth(4).click(),
    ]);

    const suggestedFilename = download.suggestedFilename();
    return {
      deepLevelHoursWorkedByVolunteerReportfileName: suggestedFilename?.trim() || '',
    };
  }

  async downloadDeepLevelGeneralCheckInByVolunteerReport(): Promise<{
    deepLevelGeneralCheckInByVolunteerReportfileName: string;
  }> {
    const [download] = await Promise.all([
      this.page.waitForEvent('download'),
      this.locators.deepLevelGeneralCheckInByVolunteerDownloadButton.click(),
    ]);

    const suggestedFilename = download.suggestedFilename();
    return {
      deepLevelGeneralCheckInByVolunteerReportfileName: suggestedFilename?.trim() || '',
    };
  }

  async downloadDeepLevelShiftCheckInByVolunteerReport(): Promise<{
    deepLevelShiftCheckInByVolunteerReportfileName: string;
  }> {
    const [download] = await Promise.all([
      this.page.waitForEvent('download'),
      this.locators.deepLevelShiftCheckInByVolunteerDownloadButton.click(),
    ]);

    const suggestedFilename = download.suggestedFilename();
    return {
      deepLevelShiftCheckInByVolunteerReportfileName: suggestedFilename?.trim() || '',
    };
  }

  async downloadHighLevelFirstTimeContributionsSummaryReport(): Promise<{
    highLevelFirstTimeContributionsReportfileName: string;
  }> {
    const [download] = await Promise.all([
      this.page.waitForEvent('download'),
      this.locators.highLevelDownloadButton.nth(5).click(),
    ]);

    const suggestedFilename = download.suggestedFilename();
    return {
      highLevelFirstTimeContributionsReportfileName: suggestedFilename?.trim() || '',
    };
  }

  async downloadHighLevelActiveContributionStatusSummaryReport(): Promise<{
    highLevelActiveContributionsStatusReportfileName: string;
  }> {
    const [download] = await Promise.all([
      this.page.waitForEvent('download'),
      this.locators.highLevelDownloadButton.nth(6).click(),
    ]);

    const suggestedFilename = download.suggestedFilename();
    return {
      highLevelActiveContributionsStatusReportfileName: suggestedFilename?.trim() || '',
    };
  }

  async downloadDeepLevelActiveContributionStatusSummaryReport(): Promise<{
    deepLevelActiveContributionsStatusReportfileName: string;
  }> {
    const [download] = await Promise.all([
      this.page.waitForEvent('download'),
      this.locators.highLevelDownloadButton.nth(7).click(),
    ]);

    const suggestedFilename = download.suggestedFilename();
    return {
      deepLevelActiveContributionsStatusReportfileName: suggestedFilename?.trim() || '',
    };
  }

  async downloadHighLevelTagAssignmentSummaryReport(): Promise<{
    highLevelTagAssignmentSummaryReportfileName: string;
  }> {
    const [download] = await Promise.all([
      this.page.waitForEvent('download'),
      this.locators.highLevelTagAssignmentDownloadButton.click(),
    ]);

    const suggestedFilename = download.suggestedFilename();
    return {
      highLevelTagAssignmentSummaryReportfileName: suggestedFilename?.trim() || '',
    };
  }

  async downloadMidLevelVolunteersWithTagReport(): Promise<{
    midLevelVolunteersWithTagReportFileName: string;
  }> {
    const [download] = await Promise.all([
      this.page.waitForEvent('download'),
      this.locators.midLevelVolunteerWithTagsDownloadButton.click(),
    ]);

    const suggestedFilename = download.suggestedFilename();
    return {
      midLevelVolunteersWithTagReportFileName: suggestedFilename?.trim() || '',
    };
  }

  async downloadMidLevelOpportunitiesWithTagsReport(): Promise<{
    midLevelOpportunitiesWithTagReportFileName: string;
  }> {
    const [download] = await Promise.all([
      this.page.waitForEvent('download'),
      this.locators.midLevelOpportunitiesWithTagsDownloadButton.click(),
    ]);

    const suggestedFilename = download.suggestedFilename();
    return {
      midLevelOpportunitiesWithTagReportFileName: suggestedFilename?.trim() || '',
    };
  }

  async downloadMidLevelShiftsWithTagsReport(): Promise<{
    midLevelShiftsWithTagReportFileName: string;
  }> {
    const [download] = await Promise.all([
      this.page.waitForEvent('download'),
      this.locators.midLevelShiftsWithTagsDownloadButton.click(),
    ]);

    const suggestedFilename = download.suggestedFilename();
    return {
      midLevelShiftsWithTagReportFileName: suggestedFilename?.trim() || '',
    };
  }

  async downloadMidLevelAvailabilityByVolunteerReport(): Promise<{
    midLevelAvailabilityByVolunteerReportFileName: string;
  }> {
    const [download] = await Promise.all([
      this.page.waitForEvent('download'),
      this.locators.midLevelAvailabilityByVolunteerDownloadButton.click(),
    ]);

    const suggestedFilename = download.suggestedFilename();
    return {
      midLevelAvailabilityByVolunteerReportFileName: suggestedFilename?.trim() || '',
    };
  }

  async downloadMidLevelSentEmailCommunicationsReport(): Promise<{
    midLevelSentEmailCommunicationsReportFileName: string;
  }> {
    const [download] = await Promise.all([
      this.page.waitForEvent('download'),
      this.locators.midLevelSentEmailCommunicationsDownloadButton.click(),
    ]);

    const suggestedFilename = download.suggestedFilename();
    return {
      midLevelSentEmailCommunicationsReportFileName: suggestedFilename?.trim() || '',
    };
  }

  async downloadDeepLevelSentEmailCommunicationsReport(): Promise<{
    deepLevelSentEmailCommunicationsReportFileName: string;
  }> {
    const [download] = await Promise.all([
      this.page.waitForEvent('download'),
      this.locators.deepLevelSentEmailCommunicationsDownloadButton.click(),
    ]);

    const suggestedFilename = download.suggestedFilename();
    return {
      deepLevelSentEmailCommunicationsReportFileName: suggestedFilename?.trim() || '',
    };
  }
}
