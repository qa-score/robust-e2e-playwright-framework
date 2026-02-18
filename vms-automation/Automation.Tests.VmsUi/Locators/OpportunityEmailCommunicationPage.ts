import { Page, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';

export class OpportunityEmailCommunicationComponent {
  constructor(private page: Page) {}

  locators = {
    organizationNavbarLink: this.page.getByTestId('vms__main-navbar_link_26861'),
    opportunityButton: this.page.getByRole('link', { name: 'Opportunities' }),
    opportunityLink: this.page.getByTestId('vms__main-navbar_link_29814'),
    selectOpportunity: this.page
      .locator('[data-testid^="vms__organization-event_table_"] tbody tr')
      .first()
      .locator('a[data-testid^="vms__organization-event_link_"]'),
    opportunityNavbarLink: this.page.getByTestId('vms__main-navbar_link_33394'),
    emailCommunicationsButton: this.page.getByRole('button', { name: /^communications$/i }),
    emailHistoryButton: this.page.getByRole('link', { name: /^email history$/i }),
    filterOpportunityLabel: this.page.getByTestId('vms__email-sent-history_button_1323'),
    emailCommunicationPageText: this.page.locator('div.box-header > p'),
    searchField: this.page.getByRole('textbox', { name: 'Search by email' }),
    filterText: this.page.locator('strong.white-c.ng-binding', {
      hasText: 'List is currently filtered',
    }),
    clearFiltersIcon: this.page.locator('i.fa-remove[uib-tooltip="Clear all Filters"]').first(),
    filterOpportunityCheckbox: this.page.getByTestId(
      'vms__email-sent-history-filter-popup_input_5660'
    ),
    filterButton: this.page.getByTestId('vms__email-sent-history-filter-popup_button_7677'),
    emailTableFirstRow: this.page
      .locator('table[data-testid^="vms__email-sent-history_table_10496"] tbody tr')
      .first(),
    detailsButton: this.page.getByTestId('vms__email-sent-history_button_17552'),
    previewMessageTab: this.page.getByTestId('vms__sent-message-details_link_3059'),
    previewMessageDiv: this.page.locator('#sentHistoryEmailPreview'),
    detailsTab: this.page.getByTestId('vms__sent-message-details_link_3330'),
    detailsTabTable: this.page.getByTestId('vms__email-performance_table_435'),
    deliveriesTab: this.page.getByTestId('vms__sent-message-details_link_3606'),
    deliveriesTabTable: this.page.getByTestId('vms__email-recipients_table_4094'),
    bonusesTab: this.page.getByTestId('vms__sent-message-details_link_3956'),
    bonusesTabTable: this.page.getByTestId('vms__email-bounces_table_1125'),
    detailsTabDoneButton: this.page.getByTestId('vms__sent-message-details_button_6438'),
    manageAutomationsTab: this.page.getByRole('link', { name: /^automations$/i }),
    createNewAutomationButton: this.page.getByTestId('vms__email-automations_button_2238'),
    addAutomationButton: this.page.getByTestId('vms__email-automations_link_3391'),
    getStartedButton: this.page.getByTestId('vms__create-automation-popup_button_2025').nth(2),
    selectTemplateButton: this.page.getByTestId('vms__create-automation-configuration_button_9646'),
    searchTemplateField: this.page.getByRole('textbox', {
      name: 'Search',
      exact: true,
    }),
    homeIcon: this.page.getByTestId('vms__main-navbar_link_26861'),
    templateCheckbox: this.page.getByTestId('vms__template-list-view_input_4087').nth(1),
    useTemplateButton: this.page.getByTestId('vms__template-list-view_button_15717'),
    selectRecipientButton: this.page.getByTestId(
      'vms__create-automation-configuration_button_16406'
    ),
    recipientSaveButton: this.page.getByTestId('vms__automation-assign-tags-popup_button_9503'),
    automationTitleField: this.page.getByTestId('vms__create-automation-configuration_input_34165'),
    automationCreateButton: this.page.getByTestId('vms__create-automation-popup_button_4028'),
    rowLocatorByName: (name: string) =>
      this.page.getByTestId('vms__email-automations_table_8982').locator('tr', {
        hasText: name,
      }),
    searchAutomationField: this.page.locator('input[placeholder="Search Automation"]'),
    automationStatusButton: this.page.locator(
      'span.ng-scope > span.blm-light-grey-c i.fa-toggle-on.fa-rotate-180'
    ),
    automationStatusOkButton: this.page.getByTestId(
      'vms__cannot-turn-on-automation-popup_button_771'
    ),
    automationsTablefirstRow: this.page
      .locator('[data-testid^="vms__email-automations_table_"] tbody tr')
      .first(),
    authenticateDomainstab: this.page.getByRole('tab', { name: /^authenticate domains$/i }),
    emailConfigurationTab: this.page.getByRole('link', { name: /^email configuration$/i }),
    authenticateNewDomainsButton: this.page.getByTestId('vms__email-domain-settings_button_2024'),
    enterDomainLabel: this.page.getByTestId('vms__add-authenticated-domain-popup_input_756'),
    generateRecordButton: this.page.getByTestId('vms__add-authenticated-domain-popup_button_1744'),
    generateOkButton: this.page.getByTestId('vms__base-warning-popup-one-btn_button_603'),
    domainsTableFirstRow: this.page
      .locator('table[data-testid^="vms__email-domain-settings_table_6194"] tbody tr')
      .first(),
    actionsButton: this.page.getByTestId('vms__email-domain-settings_button_7966'),
    removeDomainButton: this.page.getByTestId('vms__email-domain-settings_link_10091'),
    removeDomainLabel: this.page.getByTestId(
      'vms__confirm-validated-domain-type-delete-popup_input_1179'
    ),
    removeButton: this.page.getByTestId(
      'vms__confirm-validated-domain-type-delete-popup_button_1570'
    ),
    deleteAutomationButton: this.page.getByTestId('vms__email-automations_button_18433'),
    deleteContinueButton: this.page.getByTestId('vms__base-warning-popup_button_1190'),
  };
  async clickOpportunitiesNavButton() {
    await this.page.waitForLoadState('domcontentloaded');
    await this.locators.opportunityButton.waitFor({ state: 'visible' });
    await this.locators.opportunityButton.click();
  }
  async clickOpportunityLink() {
    await this.locators.selectOpportunity.click();
  }

  async clickOpportunityEmailCommunicationButton() {
    await this.locators.opportunityButton.waitFor({ state: 'visible' });
    await this.locators.opportunityButton.click();
    await this.locators.selectOpportunity.click();
    await this.locators.emailCommunicationsButton.waitFor({ state: 'visible' });
    await this.locators.emailCommunicationsButton.click();
    await this.locators.emailHistoryButton.waitFor({ state: 'visible' });
    await this.locators.emailHistoryButton.click();
    await this.locators.searchField.waitFor({ state: 'visible' });
  }

  async searchEmailFunctionality() {
    await this.locators.searchField.click();
    await this.locators.searchField.fill('update');
  }

  async hoverFirstRowOfTable() {
    await this.locators.emailTableFirstRow.waitFor({ state: 'visible' });
    await this.locators.emailTableFirstRow.hover();
  }

  async clickDetailsButtonOfEmailRecord() {
    await this.locators.detailsButton.waitFor({ state: 'visible' });
    await this.locators.detailsButton.click();
  }

  async verifyPreviewMessageTab() {
    await this.locators.previewMessageTab.waitFor({ state: 'visible' });
  }

  async clickDetailsTab() {
    await this.locators.detailsTab.waitFor({ state: 'visible' });
    await this.locators.detailsTab.click();
    await this.locators.detailsTabTable.waitFor({ state: 'visible' });
  }

  async clickDeliveriesTab() {
    await this.locators.deliveriesTab.waitFor({ state: 'visible' });
    await this.locators.deliveriesTab.click();
    await this.locators.deliveriesTabTable.waitFor({ state: 'visible' });
  }

  async clickBonusesTab() {
    await this.locators.bonusesTab.waitFor({ state: 'visible' });
    await this.locators.bonusesTab.click();
    await this.locators.bonusesTabTable.waitFor({ state: 'visible' });
  }

  async openManageAutomationsTab() {
    await this.locators.manageAutomationsTab.click();
    await this.locators.createNewAutomationButton.waitFor({ state: 'visible' });
  }

  async clickCreateAutomationButton() {
    await this.locators.createNewAutomationButton.click();
    await this.locators.addAutomationButton.waitFor({ state: 'visible' });
    await this.locators.addAutomationButton.click();
    await this.locators.getStartedButton.waitFor({ state: 'visible' });
  }

  async selectAutomationType() {
    await this.locators.getStartedButton.click();
    await this.locators.selectTemplateButton.waitFor({ state: 'visible' });
  }

  async selectTemplate() {
    await this.locators.selectTemplateButton.click();
    await this.locators.searchTemplateField.waitFor({ state: 'visible' });
    await this.locators.searchTemplateField.click();
    await this.locators.searchTemplateField.fill('Welcome');
    await this.page.waitForLoadState('load');
    await this.locators.templateCheckbox.waitFor({ state: 'visible' });
    await this.locators.templateCheckbox.click();
    await this.locators.useTemplateButton.click();
  }

  async selectRecipients() {
    await this.locators.selectRecipientButton.waitFor({ state: 'visible' });
    await this.locators.selectRecipientButton.click();
    await this.locators.recipientSaveButton.waitFor({ state: 'visible' });
    await this.locators.recipientSaveButton.click();
  }

  async fillAutomationTitleField(): Promise<{
    titleGenerated: string;
  }> {
    const randomAutomationTitle = faker.random.alpha(5);
    await this.locators.automationTitleField.fill(randomAutomationTitle);
    return {
      titleGenerated: randomAutomationTitle,
    };
  }

  async saveAutomation() {
    await this.locators.automationCreateButton.click();
    await this.locators.searchAutomationField.waitFor({ state: 'visible' });
  }

  async searchAutomation(label: string) {
    await this.locators.searchAutomationField.click();
    await this.locators.searchAutomationField.fill(label);
  }

  async changeAutomationStatus() {
    await this.locators.automationStatusButton.waitFor({ state: 'visible' });
    await this.locators.automationStatusButton.click();
    //await this.locators.automationStatusOkButton.click();
  }

  async deleteAutomation() {
    await this.locators.automationsTablefirstRow.waitFor({ state: 'visible' });
    await this.locators.automationsTablefirstRow.hover();
    await this.locators.deleteAutomationButton.waitFor({ state: 'visible' });
    await this.locators.deleteAutomationButton.click();
    await this.locators.deleteContinueButton.waitFor({ state: 'visible' });
    await this.locators.deleteContinueButton.click();
  }

  async openAuthenticateDomainsTab() {
    await this.locators.emailConfigurationTab.waitFor({ state: 'visible' });
    await this.locators.emailConfigurationTab.click();
    await this.locators.authenticateDomainstab.click();
    await this.locators.authenticateNewDomainsButton.waitFor({
      state: 'visible',
    });
  }

  async clickAuthenticateNewDomainsButton() {
    await this.locators.authenticateNewDomainsButton.click();
    await this.locators.enterDomainLabel.waitFor({ state: 'visible' });
  }

  async addNewDomain(): Promise<{
    domainAdded: string;
  }> {
    const domainName = 'bloomerang.com';
    await this.locators.enterDomainLabel.click();
    await this.locators.enterDomainLabel.fill(domainName);
    await this.locators.generateRecordButton.click();
    await this.locators.generateOkButton.waitFor({ state: 'visible' });
    await this.locators.generateOkButton.click();
    return {
      domainAdded: domainName,
    };
  }

  async hoverDomainRecord() {
    await this.locators.domainsTableFirstRow.waitFor({ state: 'visible' });
    await this.locators.domainsTableFirstRow.hover();
  }

  async clickActionsButton() {
    await this.locators.actionsButton.waitFor({ state: 'visible' });
    await this.locators.actionsButton.click();
    await this.locators.removeDomainButton.waitFor({ state: 'visible' });
    await this.locators.removeDomainButton.click();
  }

  async removeDomain() {
    await this.locators.removeDomainLabel.waitFor({ state: 'visible' });
    await this.locators.removeDomainLabel.click();
    await this.locators.removeDomainLabel.fill('REMOVE');
    await this.locators.removeButton.waitFor({ state: 'visible' });
    await this.locators.removeButton.click();
  }
}
