import { Page, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import path from 'path';
export class OrganizationRecruitmentPage {
  constructor(private page: Page) {}
  locators = {
    myOrganizationMenu: this.page.getByTestId('vms__main-navbar_link_1909'),
    organizationCard: this.page.locator('[data-cy="organization_card"]', {
      hasText: 'TestBench UI Automation 01',
    }),
    settingsTabButton: this.page.getByRole('button', { name: 'Settings' }),
    publicPageDesignTab: this.page.getByRole('link', { name: 'Public Page Design' }),
    recruitmentPageNavbarLink: this.page.getByTestId('vms__main-navbar_link_27368'),
    pageSettingsButton: this.page.getByTestId('vms__organization-details_link_1328'),
    pageSettingsHeader: this.page.locator('h2', { hasText: 'Page Settings' }),
    previewLeaderboardCheckbox: this.page.locator('label.setting-switch > span.setting-slider'),
    pageSettingsCloseButton: this.page.getByTestId(
      'vms__ghost-event-manager-details-edit-popup_button_96'
    ),
    leaderboardTitle: this.page.locator('.leader-h3 span', {
      hasText: 'TOP 10 LEADERS',
    }),
    leaderboardState: this.page.locator(
      'label.setting-switch:has([data-testid="vms__ghost-event-manager-details-edit-popup_input_1689"]) + p'
    ),
    keyInformationButton: this.page.getByTestId('vms__organization-details_link_1880'),
    addressField: this.page.getByTestId('vms__ghost-event-manager-details-edit-popup_input_7468'),
    keyInformationSaveButton: this.page.getByTestId(
      'vms__ghost-event-manager-details-edit-popup_button_15844'
    ),
    publicLinkAddressField: this.page.locator('div:has(i.fa-map-marker) >> span.col-md-11'),
    pageDescriptionButton: this.page.getByTestId('vms__organization-details_link_2441'),
    pageDescriptionField: this.page.locator('div.ql-editor[contenteditable="true"]'),
    pageDescriptionSaveButton: this.page.getByTestId(
      'vms__ghost-event-manager-details-edit-popup_button_15844'
    ),
    publicLinkDescriptionField: this.page.locator('div.ql-editor[contenteditable="false"]'),
    closeIcon: this.page.getByTestId('vms__ghost-event-manager-details-edit-popup_button_96'),
    closeContinueButton: this.page.getByTestId('vms__base-warning-popup_button_1190'),
    logoButton: this.page.getByTestId('vms__organization-details_link_3003'),
    logoBrowseButton: this.page.getByTestId('vms__crop-image_input_1826'),
    logoFileInput: this.page.getByTestId('vms__crop-image_input_1826'),
    logoSaveButton: this.page.getByTestId('vms__crop-image_button_2256'),
    coverPhotoButton: this.page.getByTestId('vms__organization-details_link_3483'),
    coverPhotoBrowseButton: this.page.getByTestId('vms__cover-photo-modal_input_1319'),
    coverFileInput: this.page.getByTestId('vms__cover-photo-modal_input_2366'),
    coverSaveButton: this.page.getByTestId('vms__cover-photo-modal_button_3286'),
    shareOnSocialButton: this.page.getByTestId('vms__organization-details_link_4984'),
    twitterLink: this.page.getByTestId('vms__post-on-socail_link_970'),
    closeModalButton: this.page.getByTestId('vms__post-on-socail_button_2136'),
    facebookLink: this.page.getByTestId('vms__post-on-socail_link_1418'),
    linkedInLink: this.page.getByTestId('vms__post-on-socail_link_1732'),
    embedOpportunitiesButton: this.page.getByTestId('vms__organization-details_link_5691'),
    copyIframeCodeButton: this.page.getByText('Copy iFrame Code', {
      exact: true,
    }),
    successToast: this.page.locator('#toast-container .toast-success .toast-message'),
    formQuestionsButton: this.page.getByRole('link', { name: 'Form & Profile Fields' }).first(),
    formQuestionComponent: this.page.locator('.box-header'),
    bioCheckbox: this.page.getByTestId('vms__form-questions_input_19024'),
    dobCheckbox: this.page.getByTestId('vms__form-questions_input_22244'),
    previewFormButton: this.page.getByTestId('vms__form-questions_button_1012'),
    closeModalButton1: this.page.getByTestId('vms__u-preview-form_button_36435'),
    formBioSection: this.page.locator('p.ng-binding', { hasText: 'Bio' }),
    formDobSection: this.page.locator('p.ng-binding', {
      hasText: 'Date of Birth',
    }),
    formOkButton: this.page.getByTestId('vms__u-preview-form_button_36435'),
    questionLabelForEditing: this.page
      .locator('[data-testid^="vms__form-questions_input_"]')
      .locator('xpath=ancestor::tr')
      .locator('show-hide-custom-form-answer-no-icon label')
      .first(),
    formActionsButton: this.page.getByTestId('vms__form-questions_button_59188'),
    formQuestionEditButton: this.page.getByTestId('vms__form-questions_link_60677'),
    questionNicknameFieldForEdit: this.page.getByTestId('vms__edit-custom-form_input_2089'),
    editDoneButton: this.page.getByTestId('vms__edit-custom-form_button_59615'),
    questionLabelByText: (label: string) =>
      this.page.locator('show-hide-custom-form-answer-no-icon >> label', {
        hasText: label,
      }),
    questionLabelForToggeling: this.page
      .locator('[data-testid^="vms__form-questions_input_"]')
      .locator('xpath=ancestor::tr')
      .locator('show-hide-custom-form-answer-no-icon label')
      .last(),
    enableCheckbox1: this.page.getByTestId('vms__form-questions_input_59054').last(),
    requiredChecbox1: this.page.getByTestId('vms__form-questions_input_59418').last(),
    previewFormButton1: this.page.getByTestId('vms__form-questions_button_74055'),
    labelWithAsterisk: this.page.locator(
      '//p[span[text()="*"] and contains(text(), "test question 5")]'
    ),
    closeModalButton2: this.page.getByTestId('vms__u-preview-form_button_36435'),
    formQuestionDeleteButton: this.page.getByTestId('vms__form-questions_link_61036'),
    deleteLabel: this.page.getByTestId('vms__admin-deleteQ_input_1971'),
    deleteConfirmButton: this.page.getByTestId('vms__admin-deleteQ_button_2490'),
    addCustomQuestion: this.page.getByTestId('vms__form-questions_button_725'),
    addAQuestionComponent: this.page.locator('.modal-header'),
    questionLabel: this.page.getByTestId('vms__add-a-custom-question_input_1109'),
    questionNicknameLabel: this.page.getByTestId('vms__add-a-custom-question_input_2189'),
    answerTypeField: this.page.getByTestId('vms__add-a-custom-question_button_3824'),
    answerTypeOptionSelection: this.page
      .getByTestId('vms__add-a-custom-question_link_5580')
      .filter({ hasText: 'Single Line Text' }),
    questionAddButton: this.page.getByTestId('vms__add-a-custom-question_button_109858'),
    tableLocator: this.page.locator('[data-testid="vms__form-questions_table_1494"]'),
    addedQuestionDiv: (label: string) =>
      this.page.locator('div.row.mb-15.ng-scope', { hasText: label }),
    controlsTab: this.page.getByRole('button', { name: 'Controls' }),
    signupWorkflowSettingsButton: this.page.getByRole('link', { name: 'Signup Workflow' }),
    availabilitySwitch: this.page.locator(
      'label.setting-switch:has(input[data-testid="vms__org-settings_input_6226"]) span.setting-slider'
    ),
    qaualificationsSwitch: this.page.locator(
      'label.setting-switch:has(input[data-testid="vms__org-settings_input_5225"]) span.setting-slider'
    ),
    publicOrganizationPageButton: this.page
      .locator('li.list-group-item', { hasText: 'Public Organization Page' })
      .first(),
    publicPageLink: this.page.getByTestId('vms__organization-details_link_6786'),
    overviewButton: this.page.getByTestId('vms__preview-org-details_button_2128'),
    qualificationTooltipTrigger: this.page.getByTestId('vms__org-overview-modal_link_999'),
    qualificationTooltip: this.page.locator('.tooltip-inner', {
      hasText: 'Select Qualifications',
    }),
    availabilityTooltipTrigger: this.page.locator('span[uib-tooltip="Select Availability"]'),
    availabilityTooltip: this.page.locator('.tooltip-inner', {
      hasText: 'Select Availability',
    }),
    newUpdateModalElement: this.page.locator('#pendo-guide-container'),
    newUpdateModalCloseButton: this.page
      .locator('#pendo-guide-container')
      .locator('button[aria-label="Close"]'),
    homeIcon: this.page.getByTestId('vms__main-navbar_link_26861'),
  };

  async navigateToRecruitmentsTab() {
    await this.page.waitForLoadState('domcontentloaded');
    await this.locators.settingsTabButton.waitFor({ state: 'visible' });
    await this.locators.settingsTabButton.click();
    await this.locators.publicPageDesignTab.waitFor({ state: 'visible' });
    await this.locators.publicPageDesignTab.click();
    await this.page.waitForLoadState('domcontentloaded');
    await this.locators.publicPageLink.waitFor({ state: 'visible' });
  }

  async openPageSettingsModal() {
    await this.locators.pageSettingsButton.click({ force: true });
    await this.locators.previewLeaderboardCheckbox.waitFor({
      state: 'visible',
    });
  }

  async toggleOnPreviewLeaderboardCheckbox() {
    await this.locators.previewLeaderboardCheckbox.setChecked(true);
  }

  async savingPageSettings() {
    await this.locators.pageSettingsCloseButton.click();
  }

  async toggleOffPreviewLeaderboardCheckbox() {
    await this.locators.previewLeaderboardCheckbox.click();
  }

  async openKeyInformationModal() {
    await this.locators.keyInformationButton.click();
    await this.locators.addressField.waitFor({ state: 'visible' });
  }

  async updateAddressField(): Promise<{
    addressGenerated: string;
  }> {
    const randomAddress = await faker.random.alpha(10);
    await this.locators.addressField.clear();
    await this.locators.addressField.fill(randomAddress);
    await expect(this.locators.keyInformationSaveButton).toBeVisible();
    await this.locators.keyInformationSaveButton.click({ force: true });
    await this.locators.addressField.waitFor({ state: 'detached' });
    return {
      addressGenerated: randomAddress,
    };
  }

  async openPageDescriptionModal() {
    await this.locators.pageDescriptionButton.click();
  }

  async updateDescriptionField() {
    const randomDescription = await faker.random.alpha(10);
    await this.locators.pageDescriptionField.clear();
    await this.locators.pageDescriptionField.fill(randomDescription);
    await expect(this.locators.pageDescriptionSaveButton).toBeVisible();
  }

  async closeDescriptionModal() {
    await this.locators.closeIcon.click();
    await this.locators.closeContinueButton.click();
  }

  async openLogoModal() {
    await this.locators.logoButton.click();
    await this.locators.logoBrowseButton.waitFor({ state: 'visible' });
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
    await this.locators.coverPhotoButton.click();
    await this.locators.coverPhotoBrowseButton.waitFor({ state: 'visible' });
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
    await this.locators.shareOnSocialButton.click();
    await this.locators.linkedInLink.waitFor({ state: 'visible' });
  }

  async closeModal() {
    await this.locators.closeModalButton.click();
  }

  async openEmbedOpportunitiesModal() {
    await this.locators.embedOpportunitiesButton.click();
  }

  async clickCopyIframeCodeButton() {
    await this.locators.copyIframeCodeButton.click();
  }

  async openFormQuestionsSection() {
    await this.locators.formQuestionsButton.click();
    await this.locators.questionLabelForEditing.waitFor({ state: 'visible' });
  }

  async togglingQuestionAsRequired() {
    await this.locators.questionLabelForToggeling.waitFor({ state: 'visible' });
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
    await this.page.waitForLoadState('load');
    await this.locators.labelWithAsterisk.waitFor({ state: 'visible' });
  }

  async closeModal2() {
    await this.locators.closeModalButton2.click();
  }

  async waitForFormQuestionComponentToLoad() {
    await this.locators.formQuestionComponent.waitFor();
  }

  async enablingFormQuestions() {
    const isBioChecked = await this.locators.bioCheckbox.isChecked();
    if (!isBioChecked) {
      await this.locators.bioCheckbox.click();
    }
  }

  async clickPreviewFormButton() {
    await this.locators.previewFormButton.click();
    await this.page.waitForLoadState('load');
  }

  async closeModal1() {
    await this.locators.closeModalButton1.click();
  }

  async clickActionButtonForEdit() {
    await this.locators.questionLabelForEditing.hover();
    await this.locators.formActionsButton.click();
  }

  async clickEditButton() {
    await this.locators.formQuestionEditButton.click();
  }

  async editQuestionField(): Promise<{
    editedNickname: string;
  }> {
    const generatedNickname = await faker.random.alpha(10);
    await this.locators.questionNicknameFieldForEdit.clear();
    await this.locators.questionNicknameFieldForEdit.fill(generatedNickname);
    await this.locators.editDoneButton.click();
    await this.page.reload();
    return {
      editedNickname: generatedNickname,
    };
  }

  async clickActionButtonForDelete(label: string) {
    const labelLocator = this.locators.questionLabelByText(label);
    await labelLocator.hover();
    await this.locators.formActionsButton.click();
  }
  async clickDeleteButton() {
    await this.locators.formQuestionDeleteButton.click();
    await this.page.waitForLoadState('load');
    await this.locators.deleteLabel.clear();
    await this.locators.deleteLabel.fill('DELETE');
    await this.locators.deleteConfirmButton.click();
  }

  async clickAddACustomQuestionButton() {
    await this.locators.addCustomQuestion.click();
  }

  async waitForAddAAQuestionComponentToLoad() {
    await this.locators.addAQuestionComponent.waitFor();
  }

  async fillQuestion(): Promise<{
    generatedQuestion: string;
  }> {
    const randomQuestion = await faker.random.alpha(5);
    await this.locators.questionLabel.clear();
    await this.locators.questionLabel.fill(randomQuestion);
    return {
      generatedQuestion: randomQuestion,
    };
  }

  async fillQuestionNickName(): Promise<{
    generatedQuestionNickname: string;
  }> {
    const randomQuestionNickname = await faker.random.alpha(5);
    await this.locators.questionNicknameLabel.clear();
    await this.locators.questionNicknameLabel.fill(randomQuestionNickname);
    return {
      generatedQuestionNickname: randomQuestionNickname,
    };
  }

  async selectAnswerType() {
    await this.locators.answerTypeField.click();
    await this.locators.answerTypeOptionSelection.click();
  }

  async clickAddButton() {
    await this.locators.questionAddButton.click();
  }

  async openSignupWorkflowSettingsSection() {
    await this.locators.controlsTab.waitFor({ state: 'visible' });
    await this.locators.controlsTab.click();
    await this.locators.signupWorkflowSettingsButton.click();
  }

  async alterSignupWorkflowSettings() {
    await this.locators.qaualificationsSwitch.setChecked(true);
  }

  async openPublicOrganizationPageSection() {
    await this.locators.settingsTabButton.click();
    await this.locators.publicPageDesignTab.waitFor({ state: 'visible' });
    await this.locators.publicPageDesignTab.click();
    //await this.locators.publicOrganizationPageButton.click();
  }

  async clickingPublicPageLink() {
    await this.locators.publicPageLink.click();
  }

  async clickMyOverviewButton() {
    await this.locators.overviewButton.waitFor({ state: 'attached' });
    await this.locators.overviewButton.click();
  }

  async qualificationIconActions() {
    await this.locators.qualificationTooltipTrigger.waitFor({ state: 'visible' });
  }

  async availabilityIconActions() {
    await this.locators.availabilityTooltipTrigger.hover();
  }
}
