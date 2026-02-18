import { Page, expect } from '@playwright/test';

export class OpportunityGroupComponent {
  constructor(private page: Page) {}

  locators = {
    opportunitiesMainNav: this.page.getByTestId('vms__main-navbar_link_2477'),
    organizationNavbarLink: this.page.getByTestId('vms__main-navbar_link_26861'),
    opportunityButton: this.page.getByRole('link', { name: 'Opportunities' }),
    opportunityLink: this.page.getByTestId('vms__main-navbar_link_29814'),
    homeIcon: this.page.getByTestId('vms__main-navbar_link_26861'),
    selectOpportunity: this.page
      .locator('[data-testid^="vms__organization-event_table_"] tbody tr')
      .nth(1)
      .locator('a[data-testid^="vms__organization-event_link_"]'),
    opportunityNavbarLink: this.page.getByTestId('vms__main-navbar_link_33394'),
    opportunityPeoplesTab: this.page.getByRole('button', { name: /^people$/i }),
    opportunityGroupsButton: this.page.getByRole('link', { name: /^groups$/i }),
    addGroupButton: this.page.getByTestId('vms__event-details-groups_button_2555'),
    inputGroupTitle: this.page.locator("//input[@id='inputRoleName']"),
    addGroupLeader: this.page.locator("(//button[normalize-space()='Group Leader'])[1]"),
    groupLeaderName: this.page.locator(
      '(//input[@data-testid="vms__add-group-leader-popup_input_2092"])[1]'
    ),
    groupLeaderSaveButton: this.page.getByTestId('vms__add-group-leader-popup_button_3844'),
    groupLeaderAccountBased: this.page.getByLabel('Account Based'),
    groupLeaderNumberBased: this.page.getByLabel('Number Based'),
    numberOfVolunteersCommitted: this.page.locator("(//input[@name='new-group-spots'])[1]"),
    warningModalNumberBasedGroup: this.page.getByTestId(
      'vms__create-group-warning-modal_button_553'
    ),
    createGroupButton: this.page.getByTestId('vms__create-group-modal_button_1496'),
    groupTitleButton: this.page.getByTestId('vms__event-details-groups_link_11147').first(),
    groupTrashIcon: this.page.getByTestId('vms__group-modal_button_57921'),
    groupDeleteLabel: this.page.getByTestId('vms__delete-group-popup_input_792'),
    groupDeleteButton: this.page.getByTestId('vms__delete-group-popup_button_1352'),
    groupTypeAccountBased: this.page.locator("//p[normalize-space()='Account-Based']"),
    groupTypeNumberBased: this.page.locator("//p[normalize-space()='Number-Based']"),
    groupLeaderHyperLink: this.page.getByTestId('vms__group-modal_link_6072'),
    numberOfVolunteersModal: this.page.locator("//input[@id='groupSizeInput']"),
    groupModalDoneButton: this.page.getByTestId('vms__group-modal_button_58487'),
    profileModal: this.page.locator('(//a[@data-testid="vms__user-profile-modal_link_1883"])[1]'),
    searchFilter: this.page.locator("//input[@placeholder='Search Groups']"),
  };

  async clickOpportunitiesNavButton() {
    await this.page.waitForLoadState('domcontentloaded');
    await this.locators.opportunityButton.waitFor({ state: 'visible' });
    await this.locators.opportunityButton.click();
  }
  async clickOpportunityLink() {
    await this.locators.selectOpportunity.click();
  }
  async clickOpportunityGroupsButton() {
    await this.locators.opportunityPeoplesTab.waitFor({ state: 'visible' });
    await this.locators.opportunityPeoplesTab.click();
    await this.locators.opportunityGroupsButton.waitFor({ state: 'visible' });
    await this.locators.opportunityGroupsButton.click();
  }
  async generateRandomGroupTitle(length: number): Promise<string> {
    let result = '';
    const alpha = 'abcdefghijklmnopqrstuvwxyz';
    for (let i = 0; i < length; i++) {
      result += alpha.charAt(Math.floor(Math.random() * alpha.length));
    }
    return result;
  }
  async createGroupAccountBasedAndCheck() {
    await expect(this.locators.addGroupButton).toBeVisible();
    await this.locators.addGroupButton.click();
    await this.locators.inputGroupTitle.clear();
    await expect(this.locators.inputGroupTitle).toBeEmpty();
    await this.locators.inputGroupTitle.click();
    const groupTitle = await this.generateRandomGroupTitle(4);
    await this.locators.inputGroupTitle.fill(groupTitle);
    await expect(this.locators.addGroupLeader).toBeVisible();
    await this.locators.addGroupLeader.click();
    await this.locators.groupLeaderName.click();
    await this.locators.groupLeaderSaveButton.click();
    await expect(this.locators.groupLeaderAccountBased).toBeVisible();
    await this.locators.groupLeaderAccountBased.click();
    await expect(this.locators.createGroupButton).toBeVisible();
    await this.locators.createGroupButton.click();
    await this.page.waitForLoadState('load');
    await this.locators.groupTitleButton.waitFor({ state: 'visible' });
    await this.locators.groupTitleButton.click();
    await expect(this.locators.groupLeaderHyperLink).toBeVisible();
    await this.locators.groupTrashIcon.click();
    await expect(this.locators.groupDeleteLabel).toBeVisible();
    await this.locators.groupDeleteLabel.click();
    await this.locators.groupDeleteLabel.fill('Delete');
    await this.locators.groupDeleteButton.click();
  }
  async generateRandomNumberOfVolunteers(length: number): Promise<string> {
    let result = '';
    const numbers = '123456789';
    for (let i = 0; i < length; i++) {
      result += numbers.charAt(Math.floor(Math.random() * numbers.length));
    }
    return result;
  }

  async createGroupNumberBasedAndCheck() {
    await expect(this.locators.addGroupButton).toBeVisible();
    await this.locators.addGroupButton.click();
    await this.locators.inputGroupTitle.clear();
    await expect(this.locators.inputGroupTitle).toBeEmpty();
    await this.locators.inputGroupTitle.click();
    const groupTitle = await this.generateRandomGroupTitle(4);
    await this.locators.inputGroupTitle.fill(groupTitle);
    await expect(this.locators.addGroupLeader).toBeVisible();
    await this.locators.addGroupLeader.click();
    await this.locators.groupLeaderName.waitFor({ state: 'visible' });
    await this.locators.groupLeaderName.click();
    await this.locators.groupLeaderSaveButton.click();
    await expect(this.locators.groupLeaderNumberBased).toBeVisible();
    await this.locators.groupLeaderNumberBased.click();
    await this.locators.numberOfVolunteersCommitted.clear();
    await expect(this.locators.numberOfVolunteersCommitted).toBeEmpty();
    const numberOfVolunteersCommitted = await this.generateRandomNumberOfVolunteers(1);
    await this.locators.numberOfVolunteersCommitted.fill(numberOfVolunteersCommitted);
    await expect(this.locators.createGroupButton).toBeVisible();
    await this.locators.createGroupButton.click();
    // const warningPopUp = this.locators.warningModalNumberBasedGroup;
    // await this.page.waitForTimeout(5000);
    // const visibleWarningPopUp = await warningPopUp.isVisible();
    // await this.page.waitForTimeout(5000);
    // if (visibleWarningPopUp) {
    //   await warningPopUp.click();
    //   await this.page.waitForTimeout(5000);
    // }
    // await this.page.waitForLoadState('load');
    // await this.locators.groupTitleButton.waitFor({ state: 'visible' });
    // await this.locators.groupTitleButton.click();
    // await expect(this.locators.groupLeaderHyperLink).toBeVisible();
    // await expect(this.locators.groupLeaderHyperLink).toBeVisible();
    // await this.locators.groupTrashIcon.click();
    // await expect(this.locators.groupDeleteLabel).toBeVisible();
    // await this.locators.groupDeleteLabel.click();
    // await this.locators.groupDeleteLabel.fill('Delete');
    // await this.locators.groupDeleteButton.click();
  }
}
