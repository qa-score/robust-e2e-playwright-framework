import { Page } from '@playwright/test';
import { faker } from '@faker-js/faker';

export class OrganizationOpportunityPage {
  constructor(private page: Page) {}

  locators = {
    myOrganizationMenu: this.page.getByTestId('vms__main-navbar_link_1909'),
    organizationCard: this.page.locator('[data-cy="organization_card"]', {
      hasText: 'TestBench UI Automation 01',
    }),
    opportunityTab: this.page.getByRole('link', { name: 'Opportunities' }),
    opportunityPageNavbarLink: this.page.getByTestId('vms__main-navbar_link_29814'),
    createOpportunityButton: this.page.getByTestId('vms__organization-event_button_1032'),
    opportunityNameLabel: this.page.getByTestId('vms__create-event_input_1780'),
    startDateField: this.page.getByTestId('vms__create-event_button_2959'),
    selectTodayDate: this.page.locator('button.today'),
    createOpportunitySaveButton: this.page.getByTestId('vms__create-event_button_6857'),
    opportunityTable: this.page.getByTestId('vms__organization-event_table_38069'),
    searchField: this.page.locator('input[placeholder="Search by Opportunity Name"]'),
    showFiltersButton: this.page.getByTestId('vms__organization-event_button_1662'),
    opportunityListingLink: this.page.getByTestId('vms__organization-event_link_13939'),
    opportunityDateRangeLink: this.page.getByTestId('vms__organization-event_link_15619'),
    startsOnRadioButton: this.page.getByTestId('vms__filter-options-popup_input_6294').first(),
    filterButton: this.page.getByTestId('vms__filter-options-popup_button_40040'),
    filterText: this.page.locator('strong.ng-binding', {
      hasText: 'Opportunities are currently filtered',
    }),
    opportunityLink: this.page.getByTestId('vms__main-navbar_link_29814'),
    clearFilterButton: this.page.getByTestId('vms__organization-event_button_34863'),
    currentLink: this.page.getByTestId('vms__organization-event_link_16502'),
    opportunitiesHappeningNowRadioButton: this.page
      .getByTestId('vms__filter-options-popup_input_6294')
      .first(),
    visibilityOFOpportunityLink: this.page.getByTestId('vms__organization-event_link_17373'),
    hiddenRadioButton: this.page.getByTestId('vms__filter-options-popup_input_6294').first(),
    signupApplicationPeriodLink: this.page.getByTestId('vms__organization-event_link_18251'),
    startsONRadioButton: this.page.getByTestId('vms__filter-options-popup_input_6294').first(),
    signupApplicationPeriodStatusLink: this.page.getByTestId('vms__organization-event_link_19186'),
    hasASignupApplicationPeriodRadioButton: this.page
      .getByTestId('vms__filter-options-popup_input_6294')
      .first(),
    opportunitySettingsLink: this.page.getByTestId('vms__organization-event_link_20555'),
    minMAxVolunteersInCategoryLink: this.page.getByTestId('vms__organization-event_link_22244'),
    belowMinimumRadioButton: this.page.getByTestId('vms__filter-options-popup_input_6294').first(),
    signupButtonStateLink: this.page.getByTestId('vms__organization-event_link_23173'),
    isOpenRadioButton: this.page.getByTestId('vms__filter-options-popup_input_6294').first(),
    goLiveLink: this.page.getByTestId('vms__organization-event_link_24110'),
    isOnRadioButton: this.page.getByTestId('vms__filter-options-popup_input_6294').first(),
    signupWorkflowSettingsLink: this.page.getByTestId('vms__organization-event_link_24986'),
    formQuestionsCheckbox: this.page.getByTestId('vms__filter-options-popup_2_input_730').first(),
    isONradioButton: this.page.getByTestId('vms__filter-options-popup_2_input_1567').first(),
    filterButton1: this.page.getByTestId('vms__filter-options-popup_2_button_2421'),
    generalCheckInLink: this.page.getByTestId('vms__organization-event_link_25925'),
    shiftCheckInLink: this.page.getByTestId('vms__organization-event_link_26805'),
    geoLocationTrackingLink: this.page.getByTestId('vms__organization-event_link_27684'),
    selfTrackingHoursWorkedLink: this.page.getByTestId('vms__organization-event_link_28574'),
    canTrackTheirOwnHoursRadioButton: this.page
      .getByTestId('vms__filter-options-popup_input_6294')
      .first(),
    tagBasedFiltersLink: this.page.getByTestId('vms__organization-event_link_29894'),
    tagLink: this.page.getByTestId('vms__organization-event_link_32409'),
    hasAnyOfTheseTagsRadioButton: this.page
      .getByTestId('vms__filter-options-popup_input_6294')
      .first(),
    allCheckBox: this.page.getByTestId('vms__filter-options-popup_input_11237').first(),
    firstRow: this.page
      .locator('[data-testid="vms__organization-event_table_38069"] tbody tr')
      .first(),
    actionsButton: this.page.getByTestId('vms__organization-event_button_43022'),
    copyOpportunityButton: this.page.getByTestId('vms__organization-event_link_44047'),
    copyOpportunityHeaderText: this.page.getByRole('heading', {
      name: 'Copy Opportunity',
    }),
    newOpportunityName: this.page.getByTestId('vms__org-copy-event_input_1285'),
    copyOpportunityRadioButton: this.page.getByTestId('vms__org-copy-event_input_6220').first(),
    copyButton: this.page.getByTestId('vms__org-copy-event_button_18952'),
    copyOpportunityComponent: this.page.locator('.modal-content'),
    copyOkButton: this.page.getByTestId('vms__simple-popup_button_734'),
    copyModalCloseButton: this.page.getByTestId('vms__org-copy-event_button_96'),
    viewOverviewButton: this.page.getByTestId('vms__organization-event_link_44661'),
    overviewTab: this.page.getByTestId('vms__organization-event-detail-modal_link_1616'),
    publicLinkField: this.page.getByTestId('vms__organization-event-detail-modal_link_10616'),
    pageSettingsTab: this.page.getByTestId('vms__organization-event-detail-modal_link_1904'),
    primaryManagerField: this.page.getByTestId(
      'vms__organization-event-detail-modal_select_146244'
    ),
    keyInformationTab: this.page.getByTestId('vms__organization-event-detail-modal_link_2192'),
    opportunityNameField: this.page.getByTestId(
      'vms__organization-event-detail-modal_input_131368'
    ),
    tagsTab: this.page.getByTestId('vms__organization-event-detail-modal_link_2496'),
    tableField: this.page.getByTestId('vms__organization-event-detail-modal_table_211713'),
    shiftAndScheduleSettingsTab: this.page.getByTestId(
      'vms__organization-event-detail-modal_link_3401'
    ),
    dateField: this.page.getByTestId('vms__organization-event-detail-modal_button_68682'),
    generalSettingsTab: this.page.getByTestId('vms__organization-event-detail-modal_link_3105'),
    closedField: this.page.locator('label', { hasText: 'Closed (OFF)' }),
    notificationSettingsTab: this.page.getByTestId(
      'vms__organization-event-detail-modal_link_3748'
    ),
    notificationsField: this.page.getByRole('heading', {
      name: 'Volunteer Notifications',
    }),
    attendanceSettingsTab: this.page.getByTestId('vms__organization-event-detail-modal_link_4077'),
    attendanceField: this.page.getByRole('heading', {
      name: 'General Attendance',
    }),
    signupWorkflowSettingsTab: this.page.getByTestId(
      'vms__organization-event-detail-modal_link_4392'
    ),
    signupField: this.page.getByRole('heading', { name: 'Signup Workflow' }),
    visibilityOfOpportunityTab: this.page.getByTestId(
      'vms__organization-event-detail-modal_link_4714'
    ),
    closeModalButton: this.page.getByTestId('vms__organization-event-detail-modal_button_211612'),
    opportunityField: this.page.getByRole('heading', {
      name: 'Signup Visibility of Opportunity Listing',
    }),
    accessButton: this.page.getByTestId('vms__organization-event_link_45185'),
    accessPageText: this.page.getByRole('heading', { name: 'Dashboard', level: 1 }),
    opportunityScheduleButton: this.page.getByTestId('vms__organization-event_link_45720'),
    schedulePageText: this.page.getByRole('heading', { name: 'Schedule' }),
    opportunityVolunteerButton: this.page.getByTestId('vms__organization-event_link_46259'),
    volunteerPageText: this.page.getByRole('heading', { name: 'Volunteers' }),
    tableRowCheckbox: this.page.getByTestId('vms__organization-event_input_40239').nth(0),
    tableRowCheckboxForDeleting: this.page
      .getByTestId('vms__organization-event_input_40239')
      .nth(7),
    clearOpportunitySelection: this.page.getByTestId('vms__organization-event_link_39531'),
    hideFiltersButton: this.page.getByTestId('vms__organization-event_button_1662'),
    takeActionButton: this.page.getByTestId('vms__organization-event_button_2366'),
    assignTagsButton: this.page.getByTestId('vms__organization-event_link_7798'),
    tagCheckbox: this.page.getByTestId('vms__bulk-action-add-tags-to-staff-modal_input_4846'),
    tagText: this.page.locator('tr', { hasText: 'Necessitat' }),
    tagLabelInTabText: this.page.getByTestId('vms__organization-event-detail-modal_button_209010'),
    assignTagSave: this.page.getByTestId('vms__bulk-action-add-tags-to-staff-modal_button_6272'),
    editGeneralSettingsButton: this.page.getByTestId('vms__organization-event_link_8151'),
    controlOption: this.page.getByTestId('controls_sub_menu'),
    signupWorkflowOption: this.page.getByTestId('vms__organization-event_link_10433'),
    turnOnOption: this.page.getByTestId('vms__edit-self-signup-setting-modal_input_928'),
    signupButtonStateCheckbox: this.page
      .getByTestId('vms__edit-self-signup-setting-modal_input_2241')
      .nth(0),
    settingsSaveButton: this.page.getByTestId('vms__edit-self-signup-setting-modal_button_13031'),
    closedButtonStateText: this.page.locator(
      '[data-testid="vms__organization-event-detail-modal_input_signup-button-state"] + .setting-slider'
    ),
    deleteOpportunityButton: this.page.getByTestId('vms__organization-event_link_11527'),
    deleteLabel: this.page.getByTestId('vms__delete-event_input_1310'),
    deleteButton: this.page.getByTestId('vms__delete-event_button_1716'),
    tableLocator: this.page.getByTestId('vms__organization-event_table_38069'),
    rowLocatorByName: (name: string) =>
      this.page.getByTestId('vms__organization-event_table_38069').locator('tr', {
        hasText: name,
      }),
    rowLocatorForDelete: this.page
      .getByTestId('vms__organization-event_table_38069')
      .locator('tbody tr')
      .first(),
    newUpdateModalElement: this.page.locator('#pendo-guide-container'),
    newUpdateModalCloseButton: this.page
      .locator('#pendo-guide-container')
      .locator('button[aria-label="Close"]'),
    homeIcon: this.page.getByTestId('vms__main-navbar_link_26861'),
  };

  async navigateToOrganizationOpportunityTab() {
    await this.page.waitForLoadState('domcontentloaded');
    await this.locators.opportunityTab.waitFor({ state: 'visible' });
    await this.locators.opportunityTab.click();
    await this.locators.showFiltersButton.waitFor({ state: 'visible' });
  }

  async navigateToOppPage() {
    await this.locators.opportunityLink.click();
  }

  async openCreateOpportunityModal() {
    await this.locators.createOpportunityButton.click();
    await this.locators.opportunityNameLabel.waitFor({ state: 'visible' });
  }

  async fillOpportunityNameField(): Promise<{
    nameGenerated: string;
  }> {
    const randomOpportunityName = faker.random.alpha(5);
    await this.locators.opportunityNameLabel.fill(randomOpportunityName);
    return {
      nameGenerated: randomOpportunityName,
    };
  }

  async getCurrentDate() {
    await this.page.click('ul.uib-datepicker-popup.dropdown-menu button.today');
  }

  async addStartDate() {
    await this.locators.startDateField.click();
    await this.page.locator('ul.uib-datepicker-popup.dropdown-menu').waitFor({ state: 'visible' });
    await this.getCurrentDate();
  }

  async clickOpportunitySaveButton() {
    await this.locators.createOpportunitySaveButton.click();
    await this.locators.createOpportunityButton.waitFor({ state: 'visible' });
  }

  async clickSearchField(label: string) {
    await this.locators.searchField.click();
    await this.locators.searchField.fill(label);
  }

  async clickShowFiltersButton() {
    await this.locators.showFiltersButton.click();
    await this.locators.opportunityListingLink.waitFor({ state: 'visible' });
  }

  async clickOpportunityListingLink() {
    await this.locators.opportunityListingLink.click();
    await this.locators.opportunityDateRangeLink.waitFor({ state: 'visible' });
  }

  async opportunityListingFilterCategory() {
    await this.clickShowFiltersButton();
    await this.clickOpportunityListingLink();
  }

  async clickOpportunityDateRangeFilter() {
    await this.locators.opportunityDateRangeLink.click();
    await this.locators.startsOnRadioButton.waitFor({ state: 'visible' });
  }

  async applyingStartsOnFilter() {
    await this.locators.startsOnRadioButton.click();
    await this.locators.filterButton.click();
  }

  async clickCurrentFilter() {
    await this.locators.currentLink.click();
    await this.locators.opportunitiesHappeningNowRadioButton.waitFor({
      state: 'visible',
    });
  }

  async applyingOpportunitiesHappeningNowFilter() {
    await this.locators.opportunitiesHappeningNowRadioButton.click();
    await this.locators.filterButton.click();
  }

  async clickVisibilityOFOpportunityFilter() {
    await this.locators.visibilityOFOpportunityLink.click();
    await this.locators.hiddenRadioButton.waitFor({ state: 'visible' });
  }

  async applyingHiddenFilter() {
    await this.locators.hiddenRadioButton.click();
    await this.locators.filterButton.click();
  }

  async clicksignupApplicationPeriodFilter() {
    await this.locators.signupApplicationPeriodLink.click();
    await this.locators.startsONRadioButton.waitFor({ state: 'visible' });
  }

  async applyingStartsONFilter() {
    await this.locators.startsONRadioButton.click();
    await this.locators.filterButton.click();
  }

  async clicksignupApplicationPeriodStatusFilter() {
    await this.locators.signupApplicationPeriodStatusLink.click();
    await this.locators.hasASignupApplicationPeriodRadioButton.waitFor({
      state: 'visible',
    });
  }

  async applyinghasASignupApplicationPeriodFilter() {
    await this.locators.hasASignupApplicationPeriodRadioButton.click();
    await this.locators.filterButton.click();
  }

  async clickOpportunitySettingsLink() {
    await this.locators.opportunitySettingsLink.click();
    // await this.locators.minMAxVolunteersInCategoryLink.waitFor({
    //   state: 'visible',
    // });
  }

  async clickShowFilters() {
    await this.clickShowFiltersButton();
  }
  async opportunitySettingsFilterCategory() {
    await this.clickOpportunitySettingsLink();
  }

  async clickMinMAxVolunteersInCategoryFilter() {
    await this.locators.minMAxVolunteersInCategoryLink.click();
    await this.locators.belowMinimumRadioButton.waitFor({ state: 'visible' });
  }

  async applyingbelowMinimumFilter() {
    await this.locators.belowMinimumRadioButton.click();
    await this.locators.filterButton.click();
  }

  async clickSignupButtonStateFilter() {
    await this.locators.signupButtonStateLink.click();
    await this.locators.isOpenRadioButton.waitFor({ state: 'visible' });
  }

  async applyingIsOpenRadioButtonFilter() {
    await this.locators.isOpenRadioButton.click();
    await this.locators.filterButton.click();
  }

  async clickGoLiveFilter() {
    await this.locators.goLiveLink.click();
    await this.locators.isOnRadioButton.waitFor({ state: 'visible' });
  }

  async applyingIsOnFilter() {
    await this.locators.isOnRadioButton.click();
    await this.locators.filterButton.click();
  }

  async clickSignupWorkflowSettingsFilter() {
    await this.locators.signupWorkflowSettingsLink.click();
    await this.locators.formQuestionsCheckbox.waitFor({ state: 'visible' });
  }

  async applyingIsONFilter() {
    await this.locators.formQuestionsCheckbox.click();
    await this.locators.isONradioButton.waitFor({ state: 'visible' });
    await this.locators.isONradioButton.click();
    await this.locators.filterButton1.click();
  }

  async clickgeneralCheckInFilter() {
    await this.locators.generalCheckInLink.click();
    await this.locators.isOnRadioButton.waitFor({ state: 'visible' });
  }

  async clickShiftCheckInLink() {
    await this.locators.shiftCheckInLink.click();
    await this.locators.isOnRadioButton.waitFor({ state: 'visible' });
  }

  async clickGeoLocationTrackingFilter() {
    await this.locators.geoLocationTrackingLink.click();
    await this.locators.isOnRadioButton.waitFor({ state: 'visible' });
  }

  async clickSelfTrackingHoursWorkedFilter() {
    await this.locators.selfTrackingHoursWorkedLink.click();
    await this.locators.isOnRadioButton.waitFor({ state: 'visible' });
  }

  async applyingCanTrackTheirOwnHoursFilter() {
    await this.locators.canTrackTheirOwnHoursRadioButton.click();
    await this.locators.filterButton.click();
  }

  async clickTagBasedFiltersLink() {
    await this.locators.tagBasedFiltersLink.click();
    //await this.locators.tagLink.waitFor({ state: 'visible' });
  }

  async tagBasedFilterCategory() {
    await this.clickTagBasedFiltersLink();
  }

  async clickTagFilter() {
    await this.locators.tagLink.click();
    await this.locators.hasAnyOfTheseTagsRadioButton.waitFor({
      state: 'visible',
    });
  }

  async applyingTagFilter() {
    await this.locators.hasAnyOfTheseTagsRadioButton.click();
    await this.locators.allCheckBox.waitFor({ state: 'visible' });
    await this.locators.allCheckBox.click();
    await this.locators.filterButton.click();
  }

  async hoverFirstRecordOfOpportunity() {
    await this.locators.firstRow.waitFor({ state: 'visible' });
    await this.locators.firstRow.hover();
    await this.locators.actionsButton.waitFor({ state: 'visible' });
  }

  async clickActionsButton() {
    await this.locators.actionsButton.click();
  }

  async clickCopyOpportunityButton() {
    await this.locators.copyOpportunityButton.click();
    await this.locators.copyOpportunityHeaderText.waitFor({ state: 'visible' });
  }

  async copyingOpportunity() {
    const fieldtext = faker.random.alpha(5);
    await this.locators.newOpportunityName.fill(fieldtext);
    await this.locators.copyOpportunityRadioButton.click();
    await this.locators.copyButton.click();
  }

  async clickCopyOkButton() {
    const isOkButtonVisible = await this.locators.copyOkButton.isVisible({
      timeout: 3000,
    });
    if (isOkButtonVisible) {
      await this.locators.copyOkButton.click();
    }
    await this.locators.copyModalCloseButton.click();
  }

  async clickCopyOksButton() {
    const isOkButtonVisible = await this.locators.copyOkButton.isVisible({
      timeout: 3000,
    });
    if (isOkButtonVisible) {
      await this.locators.copyOkButton.click();
    }
  }

  async clickViewOverviewButton() {
    await this.locators.viewOverviewButton.click();
    await this.locators.overviewTab.waitFor({ state: 'visible' });
  }

  async clickOverviewTab() {
    await this.locators.overviewTab.click();
    await this.locators.publicLinkField.waitFor({ state: 'visible' });
  }

  async clickPageSettingsTab() {
    await this.locators.pageSettingsTab.click();
  }

  async clickKeyInformationTab() {
    await this.locators.keyInformationTab.click();
  }

  async clickTagsTab() {
    await this.locators.tagsTab.click();
  }

  async clickShiftAndScheduleSettingsTab() {
    await this.locators.shiftAndScheduleSettingsTab.click();
  }

  async clickGeneralSettingsTab() {
    await this.locators.signupWorkflowSettingsTab.click();
  }

  async clickNotificationSettingsTab() {
    await this.locators.notificationSettingsTab.click();
  }

  async clickAttendanceSettingsTab() {
    await this.locators.attendanceSettingsTab.click();
  }

  async clickSignupWorkflowSettingsTab() {
    await this.locators.signupWorkflowSettingsTab.click();
  }

  async clickVisibilityOfOpportunityTab() {
    await this.locators.visibilityOfOpportunityTab.click();
  }

  async closeModal() {
    await this.locators.closeModalButton.click();
  }

  async clickAccessButton() {
    await this.locators.accessButton.click();
  }

  async clickOpportunityScheduleButton() {
    await this.locators.opportunityScheduleButton.click();
  }

  async clickOpportunityVolunteerListButton() {
    await this.locators.opportunityVolunteerButton.click();
  }

  async selectOpportunity() {
    await this.locators.tableRowCheckbox.click({ force: true });
  }

  async selectOpportunityForDeleting() {
    await this.locators.tableRowCheckboxForDeleting.click();
  }

  async clickTakeActionButton() {
    await this.locators.takeActionButton.click();
  }

  async clickHideFiltersButton() {
    await this.locators.hideFiltersButton.click();
  }

  async clickEditGeneralSettingsButton() {
    //await this.locators.copyOkButton.click();
    //await this.locators.editGeneralSettingsButton.click();
    await this.locators.controlOption.hover();
    await this.locators.signupWorkflowOption.click();
  }

  async editGeneralSettings() {
    await this.locators.turnOnOption.click();
    await this.locators.signupButtonStateCheckbox.click();
    await this.locators.settingsSaveButton.click();
  }

  async clearOpportunitySelection() {
    await this.locators.clearOpportunitySelection.click();
  }

  async generalSettingsTabNavigation() {
    await this.hoverFirstRecordOfOpportunity();
    await this.clickActionsButton();
    await this.clickViewOverviewButton();
    await this.clickGeneralSettingsTab();
  }

  async closeModal1() {
    await this.locators.closeModalButton.click();
  }

  async clickAssignTagsButton() {
    await this.locators.assignTagsButton.click();
  }

  async assignTags(): Promise<{
    tagText: string;
  }> {
    const spanText = await this.locators.tagText.textContent();
    await this.locators.tagCheckbox.click();
    await this.locators.assignTagSave.click();
    return {
      tagText: spanText ?? '',
    };
  }

  async tagTabNavigation() {
    await this.hoverFirstRecordOfOpportunity();
    await this.clickActionsButton();
    await this.clickViewOverviewButton();
    await this.clickTagsTab();
  }

  async deleteOpportunity() {
    await this.locators.deleteOpportunityButton.click();
    // await this.locators.deleteLabel.click();
    // await this.locators.deleteLabel.fill('DELETE');
    // await this.locators.deleteButton.click();
  }
}
