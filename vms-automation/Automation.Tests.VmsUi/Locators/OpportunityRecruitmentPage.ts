import { Page, expect } from '@playwright/test';
import { getRandomString } from '../HelperMethods/Helper';
import path from 'path';
export class OpportunityRecruitmentPage {
  constructor(private page: Page) {}
  locators = {
    addAQuestionComponent: this.page.locator('.modal-header'),
    organizationNavbarLink: this.page.getByTestId('vms__main-navbar_link_26861'),
    opportunityButton: this.page.getByRole('link', { name: 'Opportunities' }),
    opportunityLink: this.page.getByTestId('vms__main-navbar_link_29814'),
    selectOpportunity: this.page
      .locator('[data-testid^="vms__organization-event_table_"] tbody tr')
      .first()
      .locator('a[data-testid^="vms__organization-event_link_"]'),
    closeGuide: this.page.locator(
      'button[id^="pendo-close-guide-"], button._pendo-close-guide[aria-label="Close"]'
    ),
    opportunityNavbarLink: this.page.getByTestId('vms__main-navbar_link_33394'),
    controlsTab: this.page.getByRole('button', { name: /^Controls$/ }),
    signupWorkflowTab: this.page.getByRole('link', { name: /^Signup Workflow$/ }),
    closedStateToggleButton: this.page
      .getByTestId('vms__self-signup-settings_input_8133')
      .locator('xpath=following-sibling::span[contains(@class,"setting-slider")]'),
    openStateToggleButton: this.page.locator(
      '[data-testid="vms__self-signup-settings_input_8133"] + .setting-slider'
    ),
    signupDisabledText: this.page.locator(
      'i:has-text("Volunteers must be added or invited to the Opportunity by a Manager.")'
    ),
    signupOnText: this.page.locator(
      'label:has([data-testid="vms__org-settings_input_3128"]) + p.green-c'
    ),
    toggleOnSignupButton: this.page.locator(
      '[data-testid="vms__landing-event-detail_button_15530"]'
    ),
    toggleOffSignUpButton: this.page.locator(
      '[data-testid="vms__landing-event-detail_button_16996"]'
    ),
    profileIcon: this.page.locator('[data-cy="profile_dropdown_toggle"]'),
    logoutOption: this.page.getByTestId('vms__main-navbar_link_23683').nth(1),
    pageSettingsButton: this.page.locator(
      '[data-testid="vms__event-recruitment-public-event-page-toolbox_link_885"]'
    ),
    timeZoneLabel: this.page.locator(
      '[data-testid="org-create-event-timezone-dropdown"] [role="combobox"]'
    ),
    timeZoneDropdownOption: this.page.locator('li[role="option"] >> text=Pacific/Midway'),
    previewLeaderboardCheckbox: this.page.locator(`(//span[@class='setting-slider'])[2]`),
    pageSettingsSaveButton: this.page.locator(
      '[data-testid="vms__master-opportunity-details-popup_button_27267"]'
    ),
    closeIcon: this.page.getByTestId('vms__master-opportunity-details-popup_button_70'),
    leaderBoardContainer: this.page.locator(
      'div.default-area-box[ng-if="leaderboardSetting.previewLeaderboard"]'
    ),
    keyInformationButton: this.page.locator(
      '[data-testid="vms__event-recruitment-public-event-page-toolbox_link_1449"]'
    ),
    addressInputField: this.page.locator(
      '[data-testid="vms__master-opportunity-details-popup_input_3483"]'
    ),
    addressInputField1: this.page.locator(
      '[data-testid= "vms__master-opportunity-details-popup_input_3877"]'
    ),
    keyInformationSaveButton: this.page.locator(
      '[data-testid="vms__master-opportunity-details-popup_button_27267"]'
    ),
    publicLinkAddressField: this.page.locator('span.col-md-11.ml-6.p-0'),
    keyInformationCloseIcon: this.page.locator(
      '[data-testid="vms__master-opportunity-details-popup_button_70"]'
    ),
    pageDescriptionButton: this.page.locator(
      '[data-testid="vms__event-recruitment-public-event-page-toolbox_link_2024"]'
    ),
    pageDescriptionField: this.page.locator('div.ql-editor[contenteditable="true"]'),
    pageDescriptionSaveButton: this.page.locator('button[ng-click="popupVM.success()"]'),
    publicLinkDescriptionField: this.page.locator(
      '.ql-container.ql-disabled .ql-editor[contenteditable="false"]'
    ),
    logoButton: this.page.locator(
      '[data-testid="vms__event-recruitment-public-event-page-toolbox_link_2594"]'
    ),
    logoFileInput: this.page.locator('[data-testid^="vms__crop-image_input_"]'),
    logoSaveButton: this.page.locator('[data-testid="vms__crop-image_button_2256"]'),
    coverPhotoButton: this.page.locator(
      '[data-testid="vms__event-recruitment-public-event-page-toolbox_link_2986"]'
    ),
    coverFileInput: this.page.locator('[data-testid^="vms__cover-photo-modal_input_2366"]'),
    coverSaveButton: this.page.locator('[data-testid="vms__cover-photo-modal_button_3286"]'),
    shareOnSocialButton: this.page.locator(
      '[data-testid="vms__event-recruitment-public-event-page-toolbox_link_4107"]'
    ),
    doneButton: this.page.getByTestId('vms__post-on-socail_button_2136'),
    linkedInLink: this.page.locator('[data-testid="vms__post-on-socail_link_1732"]'),
    twitterLink: this.page.locator('[data-testid="vms__post-on-socail_link_970"]'),
    facebookLink: this.page.locator('[data-testid="vms__post-on-socail_link_1418"]'),
    settingsTab: this.page.getByRole('button', { name: /^settings$/i }),
    publicPageDesignTab: this.page.getByRole('link', { name: /^public page design$/i }).nth(0),
    publicLinkField: this.page.locator('[data-testid="vms__event-public-signup-links_link_1679"]'),
    shiftSelectionLink: this.page.locator(
      '[data-testid="vms__event-public-signup-links_link_2154"]'
    ),
    formAndProfileFieldTab: this.page
      .getByRole('link', { name: /^form\s*&\s*profile\s*fields$/i })
      .first(),
    formQuestionsButton: this.page.locator('[data-testid="vms__event-recruitment_link_5510"]'),
    formBioCheckBox: this.page.locator('[data-testid="vms__form-questions_input_19024"]'),
    formBioSection: this.page.locator('div:has(p.ng-binding:has-text("Bio")) textarea'),
    addCustomQuestion: this.page.locator('[data-testid="vms__form-questions_button_725"]'),
    questionLabel: this.page.locator('[data-testid="vms__add-a-custom-question_input_1109"]'),
    questionNicknameLabel: this.page.locator(
      '[data-testid="vms__add-a-custom-question_input_2189"]'
    ),
    answerTypeField: this.page.locator('[data-testid="vms__add-a-custom-question_button_3824"]'),
    answerTypeOptionSelection: this.page
      .getByTestId('vms__add-a-custom-question_link_5580')
      .filter({ hasText: 'Single Line Text' }),

    questionAddButton: this.page.locator(
      '[data-testid="vms__add-a-custom-question_button_109858"]'
    ),
    previewFormButton: this.page.locator('[data-testid="vms__form-questions_button_1012"]'),
    formOkButton: this.page.locator('[data-testid="vms__u-preview-form_button_36435"]'),
    formQuestionsContainer: this.page.locator('.default-margin-bottom'),
    addedQuestionLabel: this.page.locator('tr.ui-sortable-handle label'),
    tableCustomRows: this.page
      .getByTestId('vms__form-questions_table_1494')
      .locator('tbody > tr[ng-repeat="item in adminForm.lists"]'),
    questionLabelForEditing: this.page.locator('tr[ng-repeat="item in adminForm.lists"]').first(),
    actionsButton: this.page.locator('[data-testid="vms__form-questions_button_70989"]'),
    editButton: this.page.locator('[data-testid="vms__form-questions_link_72600"]'),
    questionNicknameFieldForEdit: this.page.locator(
      '[data-testid="vms__edit-custom-form_input_2089"]'
    ),
    editDoneButton: this.page.locator('[data-testid="vms__edit-custom-form_button_59615"]'),
    deleteButton: this.page.locator('[data-testid="vms__form-questions_link_72983"]'),
    closeIcon1: this.page.getByTestId('vms__admin-deleteQ_button_145'),
    deleteLabel: this.page.locator('[data-testid="vms__admin-deleteQ_input_1971"]'),
    deleteConfirmButton: this.page.locator('[data-testid="vms__admin-deleteQ_button_2490"]'),
    questionLabelForDeleting: this.page
      .locator('[data-testid="vms__form-questions_table_1494"] tbody tr')
      .last(),
    signupWorkflowSettingsButton: this.page.locator(
      '[data-testid="vms__event-recruitment_link_5864"]'
    ),
    questionLabelForToggling: this.page.locator('tr[ng-repeat="item in adminForm.lists"]').last(),
    enableCheckbox1: this.page.getByTestId('vms__form-questions_input_70536').last(),
    requiredChecbox1: this.page.getByTestId('vms__form-questions_input_70776').last(),
    labelWithAsterisk: this.page.locator('//p[span[text()="*"]]').last(),
    formQuestionsSwitch: this.page.locator(
      '[data-testid="vms__self-signup-settings_input_8133"] + .setting-slider'
    ),
    formQuestionSwitch: this.page
      .getByTestId('vms__self-signup-settings_input_8134')
      .locator('xpath=following-sibling::span[contains(@class,"setting-slider")]'),
    qualificationSwitch: this.page
      .getByTestId('vms__self-signup-settings_input_8134')
      .locator('xpath=following-sibling::span[contains(@class,"setting-slider")]'),

    // status texts (use following-sibling, not CSS +)
    qualToggleState: this.page.locator(
      'xpath=//input[@data-testid="vms__event-recruitment_input_5225"]' +
        '/ancestor::label[contains(@class,"setting-switch")]/following-sibling::p[1]'
    ),
    formQuestionToggleState: this.page.locator(
      'xpath=//input[@data-testid="vms__event-recruitment_input_4224"]' +
        '/ancestor::label[contains(@class,"setting-switch")]/following-sibling::p[1]'
    ),
    previewFormButton1: this.page.getByTestId('vms__form-questions_button_74055'),
    formOkButton1: this.page.getByTestId('vms__u-preview-form_button_36435'),
    qualificationsSwitch: this.page
      .getByTestId('vms__self-signup-settings_input_9365')
      .locator('xpath=following-sibling::span[contains(@class,"setting-slider")]'),
    formQuestionsSection: this.page.locator('p.ng-binding', {
      hasText: 'Form Questions - Volunteers will be prompted',
    }),
    qualificationsSection: this.page.locator('p.ng-binding', {
      hasText: 'Qualifications - Volunteers can view and select Public Qualifications',
    }),
    additionalDetailsForVolunteersButton: this.page.locator(
      '[data-testid="vms__event-recruitment-private-event-details_link_1017"]'
    ),
    contactNameField: this.page.locator('[data-testid="vms__additional-details_input_995"]'),
    additionalDetailsSaveButton: this.page.locator(
      '[data-testid="vms__additional-details_button_4090"]'
    ),
    desc: this.page.locator('div.ql-editor[contenteditable="false"]'),
    tableLocator: this.page.locator('[data-testid="vms__form-questions_table_1494"]'),
    addedQuestionDiv: (label: string) =>
      this.page.locator('div.row.mb-15.ng-scope', { hasText: label }),
    questionLabelByText: (label: string) =>
      this.page.locator('show-hide-custom-form-answer-no-icon >> label', {
        hasText: label,
      }),
    showFiltersButton: this.page.getByTestId('vms__organization-event_button_1662'),
    homeIcon: this.page.getByTestId('vms__main-navbar_link_26861'),
  };
  async clickOpportunitiesNavButton() {
    await this.page.waitForLoadState('domcontentloaded');
    await this.locators.opportunityButton.waitFor({ state: 'visible' });
    await this.locators.opportunityButton.click();
    await this.locators.showFiltersButton.waitFor({ state: 'visible' });
  }
  async clickOpportunityLink() {
    await this.page.waitForLoadState('domcontentloaded');
    if (await this.locators.closeGuide.isVisible()) {
      await this.locators.closeGuide.click();
    }
    await this.locators.selectOpportunity.waitFor({ state: 'visible' });
    await this.locators.selectOpportunity.click();
  }
  async logoutApp() {
    await expect(this.locators.profileIcon).toBeVisible();
    await this.locators.profileIcon.click();
    await expect(this.locators.logoutOption).toBeVisible();
    await this.locators.logoutOption.click();
  }
  async clickControlsTab() {
    //await this.locators.controlsTab.waitFor({ state: 'visible' });
    await this.locators.controlsTab.click();
  }
  async clickSignupWorkflowTab() {
    await this.locators.signupWorkflowTab.waitFor({ state: 'visible' });
    await this.locators.signupWorkflowTab.click();
  }
  async clickSettingsTab() {
    await this.locators.settingsTab.waitFor({ state: 'visible' });
    await this.locators.settingsTab.click();
  }
  async clickPublicPageDesignTab() {
    await this.locators.publicPageDesignTab.waitFor({ state: 'visible' });
    await this.locators.publicPageDesignTab.click();
  }
  async changeSignupStateToggleToOn() {
    //await expect(this.locators.closedStateToggleButton).toBeVisible();
    await this.locators.closedStateToggleButton.setChecked(true);
  }
  async changeSignupStateToggleToOff() {
    await this.locators.closedStateToggleButton.setChecked(false);
  }
  async openPageSettingsModal() {
    await expect(this.locators.pageSettingsButton).toBeVisible();
    await this.locators.pageSettingsButton.click();
  }
  async toggleOnPreviewLeaderboard() {
    await this.locators.previewLeaderboardCheckbox.scrollIntoViewIfNeeded();
    await this.locators.previewLeaderboardCheckbox.waitFor({
      state: 'visible',
    });
    await this.locators.previewLeaderboardCheckbox.setChecked(true);
    await this.locators.pageSettingsSaveButton.click();
  }

  async openKeyInformationModal() {
    await expect(this.locators.keyInformationButton).toBeVisible();
    await this.locators.keyInformationButton.click();
  }

  async closeModal() {
    await this.locators.closeIcon1.click();
  }

  async closeModal1() {
    await this.locators.closeIcon.click();
  }

  async updateAddressField(): Promise<{
    addressGenerated: string;
  }> {
    const randomAddress = await getRandomString(3);
    await expect(this.locators.addressInputField).toBeVisible();
    await this.locators.addressInputField.clear();
    await this.locators.addressInputField.fill(randomAddress);
    await expect(this.locators.keyInformationSaveButton).toBeVisible();
    await this.locators.keyInformationSaveButton.click();
    return {
      addressGenerated: randomAddress,
    };
  }

  async openPageDescriptionModal() {
    await expect(this.locators.pageDescriptionButton).toBeVisible();
    await this.locators.pageDescriptionButton.click();
    await this.page.waitForTimeout(6000);
  }

  async addingPageDescription(): Promise<{
    descriptionGenerated: string;
  }> {
    const randomDescription = await getRandomString(10);
    await expect(this.locators.pageDescriptionField).toBeVisible();
    await this.locators.pageDescriptionField.clear();
    await this.locators.pageDescriptionField.fill(randomDescription);
    await expect(this.locators.pageDescriptionSaveButton).toBeVisible();
    await this.locators.pageDescriptionSaveButton.click({ force: true });
    await this.page.waitForTimeout(5000);
    return {
      descriptionGenerated: randomDescription,
    };
  }

  async openLogoModal() {
    await this.locators.logoButton.waitFor({ state: 'visible' });
    await this.locators.logoButton.click();
  }

  async browseAndSaveLogoImage(): Promise<{
    logoImageSource: string;
  }> {
    const filePath = path.resolve('Automation.Tests.VmsUi/Sanity/Assets/bloomie.png');
    await this.locators.logoFileInput.setInputFiles(filePath);
    await expect(this.locators.logoSaveButton).toBeVisible();
    await this.locators.logoSaveButton.click();
    const source = (await this.locators.logoFileInput.getAttribute('src')) ?? '';
    return {
      logoImageSource: source,
    };
  }

  async openCoverPhotoModal() {
    await this.locators.coverPhotoButton.waitFor({ state: 'visible' });
    await this.locators.coverPhotoButton.click();
  }

  async browseAndSaveCoverImage(): Promise<{
    imageSource: string;
  }> {
    const filePath = path.resolve('Automation.Tests.VmsUi/Sanity/Assets/bloomie.png');
    await this.locators.coverFileInput.setInputFiles(filePath);
    await expect(this.locators.logoSaveButton).toBeVisible();
    await this.locators.logoSaveButton.click();
    await expect(this.locators.coverSaveButton).toBeVisible();
    await this.locators.coverSaveButton.click();
    const source = (await this.locators.coverFileInput.getAttribute('src')) ?? '';
    return {
      imageSource: source,
    };
  }

  async openShareOnSocialModal() {
    await expect(this.locators.shareOnSocialButton).toBeVisible();
    await this.locators.shareOnSocialButton.click();
  }

  async clickDoneButton() {
    await this.locators.doneButton.click();
  }

  async navigateToPublicPageLink() {
    await this.clickSettingsTab();
    await this.clickPublicPageDesignTab();
    await expect(this.locators.publicLinkField).toBeVisible();
    await this.locators.publicLinkField.click();
  }

  async navigateToShiftSelectionLink() {
    await expect(this.locators.shiftSelectionLink).toBeVisible();
    await this.locators.shiftSelectionLink.click();
  }
  async openFormQuestionsSection() {
    await this.locators.formAndProfileFieldTab.waitFor({ state: 'visible' });
    await this.locators.formAndProfileFieldTab.click();
  }

  async updatingFormQuestionsByEnabling() {
    await expect(this.locators.formBioCheckBox).toBeVisible();
    const isBioChecked = await this.locators.formBioCheckBox.isChecked();
    if (!isBioChecked) {
      await this.locators.formBioCheckBox.click();
    }
  }

  async updatingFormQuestionsByDisabling() {
    await expect(this.locators.formBioCheckBox).toBeVisible();
    await this.locators.formBioCheckBox.click();
  }

  async openingPreviewForm() {
    await expect(this.locators.previewFormButton).toBeVisible();
    await this.locators.previewFormButton.dblclick();
    await this.page.waitForLoadState('load');
  }

  async togglingQuestionAsRequired() {
    await this.locators.tableCustomRows.nth(1).waitFor({ state: 'visible' });
    await this.locators.tableCustomRows.nth(1).hover();
    const isEnableChecked = await this.locators.enableCheckbox1.isChecked();
    const isRequiredChecked = await this.locators.requiredChecbox1.isChecked();
    if (!isEnableChecked) {
      await this.locators.enableCheckbox1.click();
    }
    if (!isRequiredChecked) {
      await this.locators.requiredChecbox1.click();
    }
  }

  async openPreviewForm() {
    await this.locators.previewFormButton1.click();
    await this.locators.labelWithAsterisk.waitFor({ state: 'visible' });
  }

  async closePreviewForm() {
    await this.locators.formOkButton1.click();
  }

  async clickAddACustomQuestionButton() {
    await this.locators.addCustomQuestion.click();
  }

  async waitForAddAAQuestionComponentToLoad() {
    await this.locators.addAQuestionComponent.waitFor();
  }

  async fillQuestion(): Promise<{
    addedQuestion: string;
  }> {
    const generatedQuestion = await getRandomString(5);
    await this.locators.questionLabel.clear();
    await this.locators.questionLabel.fill(generatedQuestion);
    return {
      addedQuestion: generatedQuestion,
    };
  }

  async fillQuestionNickName(): Promise<{
    addedQuestionNickname: string;
  }> {
    const generatedQuestionNickname = await getRandomString(5);
    await this.locators.questionNicknameLabel.clear();
    await this.locators.questionNicknameLabel.fill(generatedQuestionNickname);
    return {
      addedQuestionNickname: generatedQuestionNickname,
    };
  }

  async selectAnswerType() {
    await this.locators.answerTypeField.click();
    await this.locators.answerTypeOptionSelection.click();
  }

  async clickAddButton() {
    await this.locators.questionAddButton.click();
    await this.page.waitForLoadState('load');
  }

  async addingCustomQuestionOverForm() {
    await expect(this.locators.addCustomQuestion).toBeVisible();
    await this.locators.addCustomQuestion.click();
    await this.locators.questionLabel.clear();
    await this.locators.questionLabel.fill(await getRandomString(5));
    await this.locators.questionNicknameLabel.clear();
    await this.locators.questionNicknameLabel.fill(await getRandomString(5));
    await expect(this.locators.answerTypeField).toBeVisible();
    await this.locators.answerTypeField.click();
    await this.locators.answerTypeOptionSelection.first().click();
    await expect(this.locators.questionAddButton).toBeVisible();
    await this.locators.questionAddButton.dblclick();
    await expect(this.locators.previewFormButton).toBeVisible();
    await this.locators.previewFormButton.click();
  }

  async clickActionButtonForEdit() {
    await this.locators.tableCustomRows.nth(0).hover();
    await this.locators.actionsButton.click();
  }

  async clickActionButtonForDeleting(label: string) {
    const labelLocator = this.locators.questionLabelByText(label);
    await labelLocator.hover();
    await this.locators.actionsButton.click();
  }

  async clickDeleteButton() {
    await this.locators.deleteButton.click();
    await this.page.waitForLoadState('load');
    await this.locators.deleteLabel.clear();
    await this.locators.deleteLabel.fill('DELETE');
    await this.locators.deleteConfirmButton.click();
  }

  async clickEditButton() {
    await this.locators.editButton.click();
  }

  async editQuestionField(): Promise<{
    editedNickname: string;
  }> {
    const generatedNickname = await getRandomString(5);
    await this.locators.questionNicknameFieldForEdit.clear();
    await this.locators.questionNicknameFieldForEdit.fill(generatedNickname);
    await this.locators.editDoneButton.click();
    await this.page.reload();
    return {
      editedNickname: generatedNickname,
    };
  }

  async clickActionButtonForDelete() {
    await this.locators.questionLabelForDeleting.hover();
    await this.locators.actionsButton.click();
  }
  async clickDeleteButtonForDeleting() {
    await this.locators.deleteButton.click();
    await this.page.waitForLoadState('load');
    await this.locators.closeIcon1.click();
  }
  async openSignupWorkflowSettingsModal() {
    await this.clickControlsTab();
    await this.clickSignupWorkflowTab();
  }

  async updatingSignupWorkFlowSteps() {
    await this.locators.formQuestionSwitch.waitFor({ state: 'visible' });
    await this.locators.formQuestionSwitch.setChecked(true);
    await this.locators.qualificationsSwitch.setChecked(true);
  }

  async openAdditionalDetailsForVolumnteersModal() {
    await this.clickSettingsTab();
    await this.clickPublicPageDesignTab();
    await this.locators.additionalDetailsForVolunteersButton.click();
  }

  async updatingPrivateContactName(): Promise<{
    addedContactName: string;
  }> {
    const randomName = await getRandomString(5);
    await expect(this.locators.contactNameField).toBeVisible();
    await this.locators.contactNameField.clear();
    await expect(this.locators.contactNameField).toHaveValue('', {
      timeout: 5000,
    });
    await this.locators.contactNameField.fill(randomName);
    await expect(this.locators.additionalDetailsSaveButton).toBeVisible();
    await this.locators.additionalDetailsSaveButton.click();
    return {
      addedContactName: randomName,
    };
  }
}
