import { faker } from '@faker-js/faker';
import { Page, expect } from '@playwright/test';

export class OrganizationLanguagesComponent {
  constructor(private page: Page) {}

  locators = {
    settingsTabButton: this.page.getByRole('button', { name: 'Settings' }),
    languagesTab: this.page.getByRole('link', { name: 'Languages' }),
    languageTabNavbarLink: this.page.getByTestId('vms__main-navbar_link_33068'),
    languageTabPageHeading: this.page.locator('div.box-header >> text=Language Settings'),
    addLanguageButton: this.page.getByTestId('vms__language-settings-view_button_2597'),
    languageCheckbox: this.page.getByTestId('vms__add-language-columns-popup_input_1772').nth(0),
    languageApplyButton: this.page.getByTestId('vms__add-language-columns-popup_button_2216'),
    addedLanguageName: this.page.getByText('French', { exact: true }).first(),
    dismissChanges: this.page.getByTestId('vms__language-save-warning-popup_button_1619'),
    languageFirstLabelAttribute: this.page
      .locator('textarea.form-control.edit-input.pull-left')
      .nth(0),
    // languageFirstLabelAttribute: this.page
    //   .getByTestId('vms__language-settings-view_input_20303')
    //   .nth(1),
    saveChangeButton: this.page.locator('div[ng-click="languageSettings.preSaveCheck()"]'),
    cancelChangeButton: this.page.getByTestId('vms__language-settings-view_button_9285'),
    cancelConfirmButton: this.page.getByTestId('vms__base-warning-popup_button_1190'),
    searchField: this.page.getByPlaceholder('Search Language Strings'),
    languageStringArea: this.page.getByTestId('vms__language-settings-view_input_20303').nth(1),
    clearIcon: this.page.locator('i[ng-click="clearText()"]'),
    clearLanguageStringButton: this.page.getByTestId('vms__language-settings-view_button_15494'),
    clearLanguageConfirmButton: this.page.getByTestId(
      'vms__confirm-clearing-of-language-modal_button_648'
    ),
    removeConfirmButton: this.page.getByTestId('vms__generic-confirm-dialog_button_842'),
    org1Link: this.page.getByTestId('organization-picker-item-2252'),
    switchOrg: this.page.getByRole('button', { name: 'Switch Organization (2)' }),
    org2Link: this.page.getByTestId('organization-picker-item-2253'),
  };

  async switchOrgTo1() {
    await this.locators.switchOrg.click();
    await this.locators.org1Link.click();
  }
  async switchOrgTo2() {
    await this.locators.switchOrg.click();
    await this.locators.org2Link.click();
  }

  async navigateToLanguageTab() {
    await this.page.waitForLoadState('domcontentloaded');
    await this.locators.settingsTabButton.waitFor({ state: 'visible' });
    await this.locators.settingsTabButton.click();
    await this.locators.languagesTab.click();
    await this.locators.languageTabNavbarLink.waitFor({ state: 'visible' });
  }

  async addNewLanguage() {
    await this.locators.addLanguageButton.click();
    await this.locators.languageCheckbox.waitFor({ state: 'visible' });
    await this.locators.languageCheckbox.click();
    await this.locators.languageApplyButton.click();
  }

  async fillingLanguageStrings(): Promise<{
    languageStringGenerated: string;
  }> {
    const randomLanguageString = faker.random.alpha(5) + ' Language';
    await this.locators.languageFirstLabelAttribute.fill(randomLanguageString);
    return {
      languageStringGenerated: randomLanguageString,
    };
  }

  async saveChanges() {
    await this.locators.saveChangeButton.click();
    //await this.locators.dismissChanges.click();
  }

  async cancelChanges() {
    await this.locators.cancelChangeButton.waitFor({
      state: 'visible',
    });
    await this.locators.cancelChangeButton.waitFor({ state: 'attached' });
    await expect(this.locators.cancelChangeButton).toBeEnabled({ timeout: 30000 });
    await this.locators.cancelChangeButton.click();
    await this.locators.cancelConfirmButton.click();
  }

  async searchLanguageString(addedLanguageString: string) {
    await this.locators.searchField.fill(addedLanguageString);
    await this.page.waitForLoadState('load');
  }

  async clearSearchResults() {
    await this.locators.clearIcon.click();
  }

  async clearLanguageString() {
    await this.locators.clearLanguageStringButton.click();
    await this.locators.clearLanguageConfirmButton.click();
    //await this.locators.saveChangeButton.click();
    //await this.locators.removeConfirmButton.click();
  }
}
