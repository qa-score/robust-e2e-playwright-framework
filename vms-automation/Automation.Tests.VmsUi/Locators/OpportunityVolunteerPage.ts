import { Page, expect } from '@playwright/test';
export class OpportunityVolunteerComponent {
  constructor(private page: Page) {}

  locators = {
    myOrganizationMenu: this.page.getByTestId('vms__main-navbar_link_1909'),
    organizationCard: this.page.locator('[data-cy="organization_card"]', {
      hasText: 'TestBench UI Automation 01',
    }),
    peopleTab: this.page.getByRole('button', { name: 'People' }),
    volunteersTab: this.page.getByRole('link', { name: 'Volunteers', exact: true }),
    addVolunteerButton: this.page.getByTestId('vms__event-details-volunteers_button_1935'),
    selectAllVolunteersList: this.page.getByTestId('vms__event-schedule-list-view_input_12102'),
    selectAllVolunteers: this.page.getByTestId('vms__event-schedule-list-view_input_12993'),
    volunteerActions: this.page.getByTestId('vms__take-action-by-staff-tab_button_339'),
    exportToCSV: this.page.getByRole('link', { name: 'Export to .CSV' }),
    currentColumnCSVdownload: this.page.getByRole('link', {
      name: 'Current Columns Displaying',
    }),
    allColumnsCSVdownload: this.page.getByRole('link', { name: 'All Columns' }),
    customizeCSVdownload: this.page.getByRole('link', { name: 'Customize' }),
    exportToCSVcustomDownload: this.page.getByRole('button', {
      name: 'Export to .CSV',
    }),
    showHideButton: this.page.getByTestId('vms__event-schedule-list-view_button_4834'),
    removeList: this.page.getByTestId('vms__show-hide-columns-modal_input_2406').nth(0),
    removeListApply: this.page.getByTestId('vms__show-hide-columns-modal_button_12692'),
    sendMessageLink: this.page.getByTestId('vms__take-action-by-staff-tab_link_2442'),
    requestMessage: this.page.getByTestId('vms__take-action-by-staff-tab_link_2712'),
    messageContent: this.page.locator('(//div[@class="ql-editor ql-blank"])[1]'),
    sendMessageNow: this.page.getByTestId('vms__SendMessagePopupView_button_23600'),
    sendConfirmationMessageLink: this.page.getByRole('link', {
      name: 'Schedule Confirmation Request',
    }),
    closeButton: this.page.getByTestId('vms__unsubscribed-user-detected-popup_button_96'),
    closeButton1: this.page.getByTestId('vms__SendMessagePopupView_button_96'),
    closeButton2: this.page.getByTestId('vms__base-warning-popup_button_1190'),
    opportunitiesLink: this.page.getByTestId('vms__take-action-by-organization-staff_link_4978'),
    oppLink: this.page.getByTestId('vms__take-action-by-staff-tab_link_5491'),
    cancelButton: this.page.getByTestId('vms__staff-list-bulk-add-notes-stars_button_1672'),
    addVolunteerstoOpportunities: this.page.getByTestId(
      'vms__take-action-by-organization-staff_link_5279'
    ),
    opportunitiesVolunteerAll: this.page
      .getByTestId('vms__bulk-action-add-staff-to-events-modal_input_1162')
      .nth(0),
    oppAllVolunteerDelete: this.page.getByTestId('vms__remove-staff-popup_input_857'),
    opportunitiesVolunteerAllAddButton: this.page.getByRole('button', {
      name: 'Add',
    }),

    volunteerAddButton: this.page.getByTestId('vms__organization-staff-dynamic-list_button_8068'),
    opportunitiesVolunteerAllSubSelection: this.page.getByRole('checkbox', {
      name: 'All',
    }),
    opportunitiesVolunteerRemove: this.page.getByTestId('vms__take-action-by-staff-tab_link_6580'),
    selectOpportunity: this.page.getByRole('button', {
      name: 'Select Opportunity',
    }),
    opportunitySelectByName: this.page
      .getByTestId('vms__bulk-action-remove-staff-to-events-modal_link_3802')
      .first(),
    removeButtonOnModal: this.page.getByRole('button', { name: 'Remove' }),
    closeModalButton: this.page.getByTestId('vms__bulk-action-add-staff-to-events-modal_button_34'),
    homeIcon: this.page.getByTestId('vms__main-navbar_link_26861'),
    organizationNavbarLink: this.page.getByTestId('vms__main-navbar_link_26861'),
    opportunityButton: this.page.getByRole('link', { name: 'Opportunities' }),
    opportunityLink: this.page.getByTestId('vms__main-navbar_link_29814'),
    selectOpp: this.page
      .locator('[data-testid^="vms__organization-event_table_"] tbody tr')
      .first()
      .locator('a[data-testid^="vms__organization-event_link_"]'),
    settingsTab: this.page.getByRole('button', { name: /^settings$/i }),
    opportunityNavbarLink: this.page.getByTestId('vms__main-navbar_link_33394'),
  };

  async clickOpportunitiesNavButton() {
    await this.page.waitForLoadState('domcontentloaded');
    await this.locators.organizationNavbarLink.waitFor({ state: 'visible' });
    await this.locators.opportunityButton.click();
  }
  async clickOpportunityLink() {
    await this.locators.selectOpp.click();
  }
  async navigateToVolunteersTab() {
    await this.page.waitForLoadState('domcontentloaded');
    await this.locators.peopleTab.waitFor({ state: 'visible' });
    await this.locators.peopleTab.click();
    //await this.locators.volunteersTab.waitFor({ state: 'visible' });
    await this.locators.volunteersTab.click();
    await this.page.waitForLoadState('load');
  }

  async selectAllVolunteers() {
    await this.locators.selectAllVolunteersList.click();
    await this.locators.selectAllVolunteers.click();
    //await this.locators.volunteerActions.click();
  }

  async clickVolunteerActions() {
    await this.locators.volunteerActions.waitFor({ state: 'visible' });
    await this.locators.volunteerActions.click();
  }

  async exportCurrentColumnsToCSV(): Promise<{
    fileName: string;
  }> {
    await this.selectAllVolunteers();
    await this.clickVolunteerActions();
    await this.locators.exportToCSV.hover();
    await expect(this.locators.currentColumnCSVdownload).toBeVisible();
    const [download] = await Promise.all([
      this.page.waitForEvent('download'),
      this.locators.currentColumnCSVdownload.click(),
    ]);

    const suggestedFilename = download.suggestedFilename();
    expect(suggestedFilename).toBe('current_view.csv');
    return {
      fileName: suggestedFilename ?? '',
    };
  }

  async exportAllColumnsToCSV(): Promise<{
    fileName: string;
  }> {
    //await this.selectAllVolunteers();
    await this.clickVolunteerActions();
    await this.locators.exportToCSV.hover();
    await expect(this.locators.allColumnsCSVdownload).toBeVisible();
    const [download] = await Promise.all([
      this.page.waitForEvent('download'),
      this.locators.allColumnsCSVdownload.click(),
    ]);

    const suggestedFilename = download.suggestedFilename();
    return {
      fileName: suggestedFilename ?? '',
    };
  }

  async exportCustomizeColumnsToCSV(): Promise<{
    fileName: string;
  }> {
    //await this.selectAllVolunteers();
    await this.clickVolunteerActions();
    await this.locators.exportToCSV.hover();
    await this.locators.customizeCSVdownload.click();
    await expect(this.locators.exportToCSVcustomDownload).toBeVisible();
    const [download] = await Promise.all([
      this.page.waitForEvent('download'),
      this.locators.exportToCSVcustomDownload.click(),
    ]);

    const suggestedFilename = download.suggestedFilename();
    expect(suggestedFilename).toBe('default_name.csv');
    return {
      fileName: suggestedFilename ?? '',
    };
  }

  async removeallColumnsfromList() {
    // await this.locators.selectAllVolunteersList.click();
    // await this.locators.selectAllVolunteers.click();
    await this.locators.showHideButton.click();
    await this.locators.removeList.click();
    await this.locators.removeListApply.click();
  }

  async sendMessage() {
    //await this.selectAllVolunteers();
    await this.clickVolunteerActions();
    await this.locators.sendMessageLink.hover();
    await this.locators.requestMessage.click();
    await this.locators.messageContent.fill('Test Message, Please ignore');
    await this.locators.sendMessageNow.click();
  }

  async closeModal() {
    await this.locators.closeButton.click();
    await this.locators.closeButton1.click();
    await this.locators.closeButton2.click();
  }

  async sendConfirmationMessage() {
    //await this.selectAllVolunteers();
    await this.clickVolunteerActions();
    await this.locators.sendMessageLink.hover();
    await this.locators.sendConfirmationMessageLink.click();
    await this.locators.sendMessageNow.click();
    await this.page.waitForLoadState('load');
  }

  async Opportunities() {
    //await this.selectAllVolunteers();
    // await this.locators.closeButton1.click();
    // await this.locators.closeButton2.click();
    await this.clickVolunteerActions();
    await this.locators.oppLink.click();
    await this.locators.cancelButton.click();
    // await this.locators.opportunitiesVolunteerAll.click();
    // await this.locators.opportunitiesVolunteerAllSubSelection.click();
    // await this.locators.opportunitiesVolunteerAllAddButton.click();
    // await this.locators.volunteerAddButton.waitFor({ state: 'visible' });
  }

  async RemoveOpportunities() {
    //await this.selectAllVolunteers();
    //await this.locators.closeModalButton.click();
    await this.clickVolunteerActions();
    await this.locators.opportunitiesVolunteerRemove.click();
  }
}
