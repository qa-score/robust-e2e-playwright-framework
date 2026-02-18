import { Page } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { generateSecurePassword } from '../HelperMethods/Helper';
import { config } from '../envConfig';
import { LoginComponent } from '../Locators/LogInPage';
import path from 'path';
const { email, password } = config;

export class OpportunitySignupPage {
  constructor(private page: Page) {}
  locators = {
    organizationNavbarLink: this.page.getByTestId('vms__main-navbar_link_26861'),
    opportunityButton: this.page.getByRole('link', { name: 'Opportunities' }),
    opportunityLink: this.page.getByTestId('vms__main-navbar_link_29814'),
    oppLink: this.page.getByTestId('vms__main-navbar_link_33662'),
    opportuntiyCreateButton: this.page.getByTestId('vms__organization-event_button_1032'),
    createOpportunityLabel: this.page.getByRole('heading', {
      name: 'Create Opportunity',
    }),
    myOrganizationsDropdown: this.page.getByTestId('vms__create-event_select_1131'),
    createOpportunityHeader: this.page.locator('h2.text-center', {
      hasText: 'Create Opportunity',
    }),
    opportunityNameLabel: this.page.getByTestId('vms__create-event_input_1780'),
    startDateField: this.page.getByTestId('vms__create-event_button_2959'),
    selectTodayDate: this.page.locator('button.today'),
    createOpportunitySaveButton: this.page.getByTestId('vms__create-event_button_6857'),
    signupOnButton: this.page.locator(
      '[data-testid="vms__self-signup-settings_input_8133"] + .setting-slider'
    ),
    additionalDetailsButton: this.page.getByTestId(
      'vms__event-recruitment-private-event-details_link_1017'
    ),
    contactNameField: this.page.getByTestId('vms__additional-details_input_995'),
    phoneNumField: this.page.getByTestId('vms__additional-details_input_2450'),
    additionalDetailsSaveButton: this.page.getByTestId('vms__additional-details_button_4090'),
    documentsButton: this.page.getByTestId(
      'vms__event-recruitment-private-event-details_link_1666'
    ),
    documentInputField: this.page.getByTestId('vms__documentsView_input_655'),
    documentUploadButton: this.page.getByTestId('vms__documentsView_button_1897'),
    documentTitleColumn: this.page.locator(
      'table[data-testid^="vms__documentsView_table_"] tbody tr:first-child td:nth-child(1)'
    ),
    documentDoneButton: this.page.getByTestId('vms__documentsView_button_6772'),
    formQuestionsButton: this.page.getByTestId('vms__event-recruitment_link_5510'),
    settingsTab: this.page.getByRole('button', { name: 'Settings' }),
    publicPageDesignTab: this.page.getByRole('link', { name: /Public Page Design/i }),
    formAndProfileFieldTab: this.page.getByRole('link', { name: /^form\s*&\s*profile\s*fields$/i }),
    bioCheckbox: this.page.getByTestId('vms__form-questions_input_19024'),
    dobCheckbox: this.page.getByTestId('vms__form-questions_input_22244'),
    genderCheckbox: this.page.getByTestId('vms__form-questions_input_25402'),
    tShirtSizeCheckbox: this.page.getByTestId('vms__form-questions_input_28791'),
    mobileNumCheckbox: this.page.getByTestId('vms__form-questions_input_32528'),
    addressCheckbox: this.page.getByTestId('vms__form-questions_input_37831'),
    emergencyContactCheckbox: this.page.getByTestId('vms__form-questions_input_43095'),
    signupWorkflowSettingsButton: this.page.getByTestId('vms__event-recruitment_link_5864'),
    controlsTab: this.page.getByRole('button', { name: /^Controls$/ }),
    signupWorkflowTab: this.page.getByRole('link', { name: /^Signup Workflow$/ }),
    generalTab: this.page.getByRole('link', { name: /^General$/ }),
    formQuestionsSwitch: this.page.locator(
      '[data-testid="vms__self-signup-settings_input_8134"] + .setting-slider'
    ),
    availabilitySwitch: this.page.locator(
      '[data-testid="vms__self-signup-settings_input_22907"] + .setting-slider'
    ),
    qualificationsSwitch: this.page.locator(
      '[data-testid="vms__self-signup-settings_input_9365"] + .setting-slider'
    ),
    rolesSwitch: this.page.locator(
      '[data-testid="vms__self-signup-settings_input_16129"] + .setting-slider'
    ),
    addCustomQuestionButton: this.page.getByTestId('vms__form-questions_button_725'),
    questionLabel: this.page.getByTestId('vms__add-a-custom-question_input_1109'),
    questionNicknameLabel: this.page.getByTestId('vms__add-a-custom-question_input_2189'),
    answerTypeLabel: this.page.getByTestId('vms__add-a-custom-question_button_3824'),
    singleLineAnswerType: this.page.getByTestId('vms__add-a-custom-question_link_5580').first(),
    customQuestionAddButton: this.page.getByTestId('vms__add-a-custom-question_button_109858'),

    rolesAndQualificationsIcon: this.page.locator(
      'li[popover-title="Roles & Qualifications"] i.init-icon-role'
    ),
    addRoleButton: this.page.getByTestId('vms__roles-tab_button_2982'),
    createNewRoleButton: this.page.getByTestId('vms__roles-tab_link_3935'),
    nameField: this.page.getByTestId('vms__make-role_input_1786'),
    saveRoleButton: this.page.getByTestId('vms__make-role_button_18308'),
    qualificationsLink: this.page.getByTestId('vms__roles-qualifications-tab_link_1070'),
    addQualificationButton: this.page.getByTestId('vms__qualifications-tab_button_1690'),
    createNewQualification: this.page.getByTestId('vms__qualifications-tab_link_2542'),
    qualificationNameField: this.page.getByTestId('vms__create-new-qual_input_2151'),
    qualificationSaveButton: this.page.getByTestId('vms__create-new-qual_button_5078'),
    publicPageLink: this.page.getByTestId('vms__event-public-signup-links_link_1679'),
    generalSettingsIcon: this.page.locator('i.init-icon-event-settings'),
    removeFromOpportunitySwitch: this.page.locator(
      '[data-testid="vms__general-settings_input_51048"] + .setting-slider'
    ),
    deleteOpportunityButton: this.page.getByTestId('vms__general-settings_button_58043'),
    deleteOpportunityLabel: this.page.getByTestId('vms__delete-event-modal_input_1122'),
    confirmDeleteButton: this.page.getByTestId('vms__delete-event-modal_button_1536'),
    recruitmentIcon: this.page.locator('i.init-icon-event-recuitment'),
    profileIcon: this.page.getByTestId('vms__main-navbar_link_16085'),
    logoutOption: this.page.getByTestId('vms__main-navbar_link_23683').last(),
    volunteerLogoutOption: this.page.getByTestId('vms__main-navbar_link_23683').first(),
    switchToManagerView: this.page.getByRole('link', { name: 'Switch to Manager View' }),
    loginButton: this.page.getByTestId('vms__login-new_button_14583'),
    signupButton: this.page.getByTestId('vms__landing-event-detail_button_15530'),
    formEmailField: this.page.getByTestId('vms__staff-form-login-popup_input_7013'),
    emailNextButton: this.page.getByTestId('vms__staff-form-login-popup_button_11130'),
    formFirstNameField: this.page.getByTestId('vms__staff-form-login-popup_input_25534'),
    formLastNameField: this.page.getByTestId('vms__staff-form-login-popup_input_27004'),
    formPasswordField: this.page.getByTestId('vms__staff-form-login-popup_input_28504'),
    formPasswordField1: this.page.getByTestId('vms__staff-form-login-popup_input_16702'),
    formNextButton1: this.page.getByTestId('vms__staff-form-login-popup_button_19324'),
    authenticationCheckbox1: this.page.getByTestId('vms__staff-form-login-popup_input_29614'),
    authenticationCheckbox2: this.page.getByTestId('vms__staff-form-login-popup_input_30212'),
    recaptchaCheckbox: this.page
      .frameLocator('iframe[title="reCAPTCHA"]')
      .locator('#recaptcha-anchor'),
    nextButton: this.page.getByTestId('vms__staff-form-login-popup_button_32886'),
    bioField: this.page.locator(
      'textarea[ng-model="regQuestions.access.userProfile.personalProfileDetails"]'
    ),
    yearSelectInDOB: this.page.getByTestId('vms__accessBirthdayPicker_select_148'),
    monthSelectInDOB: this.page.getByTestId('vms__accessBirthdayPicker_select_436'),
    daySelectInDOB: this.page.getByTestId('vms__accessBirthdayPicker_select_729'),
    bloodGroupField: this.page.getByTestId('vms__short-text_input_1145'),
    genderField: this.page.locator(
      'select[data-testid="vms__registration-questions-user-profile_select_9246"]'
    ),
    mobilePhoneField: this.page.getByTestId('vms__registration-questions-user-profile_input_10676'),
    addressField: this.page.getByTestId('vms__registration-questions-user-profile_input_12058'),
    cityField: this.page.locator('access-city-selector-v2 input[placeholder="City Name"]'),
    postalCodeField: this.page.getByTestId('vms__registration-questions-user-profile_input_18301'),
    emergencyContactNameField: this.page.getByTestId(
      'vms__registration-questions-user-profile_input_19528'
    ),
    emergencyContactPhoneNumField: this.page.getByTestId(
      'vms__registration-questions-user-profile_input_20740'
    ),
    tShirtSizeField: this.page.locator(
      'select[data-testid="vms__registration-questions-user-profile_select_26409"]'
    ),
    formNext1StepButton: this.page.getByTestId('vms__registration-questions_button_2642'),
    qualificationSelectionButton: this.page.getByTestId('vms__pick-qualifications_input_2005'),
    formNext2StepButton: this.page.getByTestId('vms__pick-qualifications_button_3303'),
    roleSelectionButton: this.page.getByTestId('vms__pick-qualified-roles_input_4526'),
    formNext3StepButton: this.page.getByTestId('vms__pick-qualified-roles_button_10848'),
    formAvailabilitySelectionButton: this.page
      .locator('button[data-testid="vms__drag-to-select-table_button_10253"]')
      .first(),

    formNext4StepButton: this.page.getByTestId('vms__pick-availabilities_button_5952'),
    formNext5StepButton: this.page.getByTestId('vms__pick-qulified-shifts_button_21572'),
    formContinueButton: this.page.getByTestId('vms__base-warning-popup_button_1190'),
    formGoHomeButton: this.page.getByTestId('vms__my-selected-shifts_button_8590'),
    opportunityNavbarLink: this.page.getByTestId('vms__main-navbar_link_33662'),
    doneButton: this.page.getByTestId('vms__user-profile-modal_button_126392'),
    overviewButton: this.page.getByTestId('vms__preview-event-details_button_1509'),
    privateContactNameText: this.page.locator(
      'div[ng-if="eventAdditionalDetails.private_event_contact_name"] span.ng-binding'
    ),
    phoneNumberText: this.page.getByTestId('vms__my-event-detail-modal_link_50409'),
    availabilityTab: this.page.getByTestId('vms__my-event-detail-modal_link_1790'),
    availabilityEditButton: this.page.getByTestId('vms__my-event-detail-modal_button_38698'),
    availableSlotButton: this.page.getByTestId('vms__drag-to-select-table_button_10253'),
    availabilitySaveButton: this.page.getByTestId('vms__my-event-detail-modal_button_40073'),
    availableCell: this.page.locator('div.availability-time-slot.darker-green'),
    allDaySlot: this.page.locator('div.availability-time-slot', {
      hasText: 'All Day',
    }),
    myRolesTab: this.page.getByTestId('vms__my-event-detail-modal_link_2074'),
    roleText: this.page.locator('div[ng-repeat*="myScheduleRoleFilter"] strong.ng-binding').first(),
    myQualificationsTab: this.page.getByTestId('vms__my-event-detail-modal_link_2307'),
    qualificationText: this.page
      .locator('div[ng-repeat*="myScheduleSkillFilter"] strong.ng-binding')
      .first(),
    myFormAnswersTab: this.page.getByTestId('vms__my-event-detail-modal_link_2549'),
    formAnswerColumn: this.page.locator(
      'table[data-testid^="vms__my-event-detail-modal_table_"] tbody tr td[data-title="Response"] pre'
    ),
    documentsTab: this.page.getByTestId('vms__my-event-detail-modal_link_2831'),
    documentTitle: this.page.locator(
      'table[data-testid^="vms__my-event-detail-modal_table_"] td[data-title="Document Title"] span.ng-binding'
    ),
    hoursWorkedTab: this.page.getByTestId('vms__my-event-detail-modal_link_3047'),
    addHoursWorkedButton: this.page.getByTestId('vms__sub-service-time-view_button_3487'),
    dateField: this.page.getByTestId('vms__ServiceTimePopupView_input_4571'),
    todayDateButton: this.page.locator('button.today >> span.text-info'),
    hoursField: this.page.getByTestId('vms__add-hours-methods_input_2986'),
    minutesField: this.page.getByTestId('vms__add-hours-methods_input_3347'),
    hoursSubmitButton: this.page.getByTestId('vms__ServiceTimePopupView_button_10249'),
    homeIcon: this.page.getByTestId('vms__main-navbar_link_26861'),
    oppHomeIcon: this.page.getByTestId('vms__main-navbar_link_1245'),
    firstRow: this.page
      .locator('[data-testid^="vms__sub-service-time-view_table_"] tbody tr')
      .first(),
    totalHoursFirstRow: this.page.locator(
      '[data-testid^="vms__sub-service-time-view_table_"] tbody tr:first-child td[data-title="Total Hours"] span.ng-binding'
    ),
    overviewModalOkButton: this.page.getByTestId('vms__my-event-detail-modal_button_57413'),
    opportunityCardByTitle: (title: string) =>
      this.page.locator('div.card-wrapper h3', { hasText: title }).first(),

    opportunityByTitle: (opportunityName: string) =>
      this.page.locator('table tr').filter({
        has: this.page.getByRole('link', { name: opportunityName }),
      }),
    volunteersListIcon: this.page.locator('i.init-icon-volunteers'),
    peopleTab: this.page.getByRole('button', { name: 'People' }),
    volunteersTab: this.page.getByRole('link', { name: 'Volunteers', exact: true }),
    profileCheckbox: this.page.getByTestId('vms__event-schedule-list-view_input_27752'),
    ProfileNameInVolunteerTable: this.page
      .locator('.data-table-row', { hasText: 'Profile' })
      .first()
      .locator('a.ng-binding'),
    removeMeButton: this.page.getByTestId('vms__preview-event-details_button_3017'),
    confirmRemoveButton: this.page.getByTestId('vms__event-account-delete_button_949'),
    automationTestVolunteer: this.page.locator('a.ng-binding', {
      hasText: 'automation Test',
    }),
    profileDetailsTab: this.page.getByTestId('vms__user-profile-modal_link_1883'),
    profileDetailsText: this.page.locator('h3.ng-binding', {
      hasText: 'Profile Information',
    }),
    profileFirstName: this.page
      .locator('strong.ng-binding', { hasText: 'First Name' })
      .locator('xpath=following-sibling::div[1]'),
    profileLastName: this.page
      .locator('strong.ng-binding', { hasText: 'Last Name' })
      .locator('xpath=following-sibling::div[1]'),
    profileDOB: this.page
      .locator('strong.ng-binding', { hasText: 'Date of Birth' })
      .locator('xpath=following-sibling::div[1]'),
    profileGender: this.page
      .locator('strong.ng-binding', { hasText: 'Gender' })
      .locator('xpath=following-sibling::div[1]'),
    profileTshirtSize: this.page
      .locator('strong.ng-binding', { hasText: 'T-Shirt Size' })
      .locator('xpath=following-sibling::div[1]'),
    profileBio: this.page
      .locator('strong.ng-binding', { hasText: 'Bio' })
      .locator('xpath=following-sibling::div[1]'),
    searchField: this.page.getByPlaceholder('Search by Opportunity Name'),
    firstOppLink: this.page.locator(
      'table[data-testid^="vms__organization-event_table_"] tbody tr:first-of-type a[data-testid^="vms__organization-event_link_"]'
    ),
  };
  async clickOpportunitiesNavButton() {
    await this.page.waitForLoadState('domcontentloaded');
    await this.locators.organizationNavbarLink.waitFor({ state: 'visible' });
    await this.locators.opportunityButton.click();
  }
  async clickOpportunity() {
    await this.locators.opportunityLink.click();
  }
  async clickOpportunityCard() {
    await this.locators.opportuntiyCreateButton.click();
    await this.locators.createOpportunityHeader.waitFor({ state: 'visible' });
  }
  async selectingOrganization() {
    await this.locators.myOrganizationsDropdown.click();
    await this.locators.myOrganizationsDropdown.selectOption({
      label: 'TestBench UI Automation 01',
    });
  }
  async fillOpportunityName(): Promise<{
    addedOpportunityName: string;
  }> {
    const randomOpportunityName = await faker.random.alphaNumeric(10);
    await this.locators.opportunityNameLabel.fill(randomOpportunityName);
    return {
      addedOpportunityName: randomOpportunityName,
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

  async clickSaveButton() {
    await this.locators.createOpportunitySaveButton.click();
  }

  // async enableOpportunitySignupForm() {
  //   await this.locators.signupOnButton.waitFor({ state: 'visible' });
  //   await this.locators.signupOnButton.click();
  // }
  async openAdditionalDetailsForVolunteerModal() {
    await this.locators.additionalDetailsButton.click();
    await this.locators.contactNameField.waitFor({ state: 'visible' });
  }
  async fillingAdditionalDetailsForm(): Promise<{
    contactNameAdded: string;
    phoneNumAdded: string;
  }> {
    const addedName = 'abc';
    const addedNum = '123456789';
    await this.locators.contactNameField.clear();
    await this.locators.contactNameField.fill(addedName);
    await this.locators.phoneNumField.waitFor({ state: 'visible' });
    await this.locators.phoneNumField.clear();
    await this.locators.phoneNumField.fill(addedNum);
    await this.locators.additionalDetailsSaveButton.click();
    return {
      contactNameAdded: addedName,
      phoneNumAdded: addedNum,
    };
  }
  async openDocumentsModal() {
    await this.locators.documentsButton.click();
  }
  async uploadDocuments(): Promise<{
    uploadedDocumentTitle: string;
  }> {
    const filePath = path.resolve('Automation.Tests.VmsUi/Sanity/Assets/bloomie.png');
    await this.locators.documentInputField.waitFor({ state: 'attached' });
    await this.locators.documentInputField.setInputFiles(filePath);
    await this.locators.documentUploadButton.click();
    const documentTitleColumnText = (await this.locators.documentTitleColumn.textContent()) ?? '';
    await this.locators.documentDoneButton.click();
    return {
      uploadedDocumentTitle: documentTitleColumnText,
    };
  }
  async openFormQuestionsModal() {
    //await this.locators.formQuestionsButton.click();
    await this.locators.settingsTab.waitFor({ state: 'visible' });
    await this.locators.settingsTab.click();
    await this.locators.formAndProfileFieldTab.waitFor({ state: 'visible' });
    await this.locators.formAndProfileFieldTab.click();
    await this.locators.bioCheckbox.waitFor({ state: 'visible' });
  }
  async enableFormQuestionsForSignupForm() {
    const isBioChecked = await this.locators.bioCheckbox.isChecked();
    if (!isBioChecked) {
      await this.locators.bioCheckbox.click();
    }

    const isDOBChecked = await this.locators.dobCheckbox.isChecked();
    if (!isDOBChecked) {
      await this.locators.dobCheckbox.click();
    }

    // const isGenderChecked = await this.locators.genderCheckbox.isChecked();
    // if (!isGenderChecked) {
    //   await this.locators.genderCheckbox.click();
    // }
    // await this.locators.addCustomQuestionButton.click();
    // await this.locators.questionLabel.waitFor({ state: 'visible' });
    // await this.locators.questionLabel.fill('Blood Group');
    // await this.locators.questionNicknameLabel.fill('Blood Group');
    // await this.locators.answerTypeLabel.click();
    // await this.locators.singleLineAnswerType.click();
    // await this.locators.customQuestionAddButton.dblclick();
  }
  async openSignupWorkflowSettingsModal() {
    // await this.locators.signupWorkflowSettingsButton.click();
    // await this.locators.formQuestionsSwitch.waitFor({ state: 'visible' });
    await this.locators.controlsTab.click();
    await this.locators.signupWorkflowTab.waitFor({ state: 'visible' });
    await this.locators.signupWorkflowTab.click();
  }
  async enableSignupWorkflowSettingsForSignupForm() {
    await this.locators.signupOnButton.click();
    await this.locators.formQuestionsSwitch.click();
    await this.locators.availabilitySwitch.click();
    // const isSignupChecked = await this.locators.signupOnButton.isChecked();
    // if (!isSignupChecked) {
    //   await this.locators.signupOnButton.click();
    // }
    // const isFormQuestionsChecked = await this.locators.formQuestionsSwitch.isChecked();
    // if (!isFormQuestionsChecked) {
    //   await this.locators.formQuestionsSwitch.click();
    // }

    // const isavailabilityChecked = await this.locators.availabilitySwitch.isChecked();
    // if (!isavailabilityChecked) {
    //   await this.locators.availabilitySwitch.click();
    // }
    // await this.locators.signupOnButton.setChecked(true);
    // await this.locators.formQuestionsSwitch.setChecked(true);
    // await this.locators.availabilitySwitch.setChecked(true);
    // await this.locators.qualificationsSwitch.click();
    // await this.locators.rolesSwitch.click();
  }

  async navigateToRolesAndQualificationsTab() {
    await this.locators.rolesAndQualificationsIcon.click();
    await this.locators.addRoleButton.waitFor({ state: 'visible' });
  }

  async addNewRole(): Promise<{
    roleNameAdded: string;
  }> {
    const addedRole = 'Test Role';
    await this.locators.addRoleButton.click();
    await this.locators.createNewRoleButton.waitFor({ state: 'visible' });
    await this.locators.createNewRoleButton.click();
    await this.locators.nameField.waitFor({ state: 'visible' });

    await this.locators.nameField.fill(addedRole);
    await this.locators.saveRoleButton.click();
    await this.locators.qualificationsLink.waitFor({ state: 'visible' });
    return {
      roleNameAdded: addedRole,
    };
  }

  async addNewQualification(): Promise<{
    qualificationNameAdded: string;
  }> {
    const addedQualification = 'Test Qualification';
    await this.locators.qualificationsLink.click();
    await this.locators.addQualificationButton.waitFor({ state: 'visible' });
    await this.locators.addQualificationButton.click();
    await this.locators.createNewQualification.waitFor({ state: 'visible' });
    await this.locators.createNewQualification.click();
    await this.locators.qualificationNameField.waitFor({ state: 'visible' });
    await this.locators.qualificationNameField.fill(addedQualification);
    await this.locators.qualificationSaveButton.click();
    await this.locators.generalSettingsIcon.waitFor({ state: 'visible' });
    return {
      qualificationNameAdded: addedQualification,
    };
  }

  async navigateToGeneralSettingsTab() {
    await this.locators.generalTab.click();
    await this.locators.removeFromOpportunitySwitch.waitFor({
      state: 'visible',
    });
  }

  async enableRemoveFromOpportunitySwitch() {
    if (!(await this.locators.removeFromOpportunitySwitch.isChecked())) {
      await this.locators.removeFromOpportunitySwitch.click();
    }
    //await this.locators.recruitmentIcon.click();
    //await this.locators.publicPageLink.waitFor({ state: 'visible' });
  }

  async navigateToPublicPageDesignTab() {
    await this.locators.settingsTab.click();
    await this.locators.publicPageDesignTab.click();
  }

  async clickPublicPageLink() {
    await this.locators.publicPageLink.waitFor({ state: 'visible' });
    await this.locators.publicPageLink.click();
  }

  async logoutOpportunity() {
    await this.locators.profileIcon.click();
    await this.locators.logoutOption.click();
    await this.page.waitForLoadState('load');
  }
  async fillingSignupForm(): Promise<{
    addedFirstName: string;
    addedLastName: string;
    // addedEmail: string;
    // addedPassword: string;
  }> {
    const firstNameText = 'automation';
    const lastNameText = 'Test';
    const password = await generateSecurePassword();
    const randomEmail = faker.random.alpha({ count: 5, upcase: false }) + '@test.com';
    await this.locators.signupButton.click();
    await this.locators.formEmailField.fill(randomEmail);
    await this.locators.emailNextButton.click();
    await this.locators.formFirstNameField.waitFor({ state: 'visible' });
    await this.locators.formFirstNameField.fill(firstNameText);
    await this.locators.formLastNameField.fill(lastNameText);
    await this.locators.formPasswordField.fill(password);
    await this.locators.authenticationCheckbox1.click();
    await this.locators.authenticationCheckbox2.click();
    await this.locators.nextButton.click();
    return {
      addedFirstName: firstNameText,
      addedLastName: lastNameText,
      // addedEmail: randomEmail,
      // addedPassword: password,
    };
  }
  async completingSignupFormSteps() {
    //const cutomFormFieldAnswer = 'A+';
    const formBioField = 'Test automation';
    //const formGenderField = 'Male';
    //const formTshirtSizeField = 'Medium';
    //await this.locators.bioField.fill(formBioField);
    // await this.locators.yearSelectInDOB.selectOption('1995');
    // await this.locators.monthSelectInDOB.selectOption({ label: 'January' });
    // await this.locators.daySelectInDOB.selectOption('15');
    // await this.locators.genderField.selectOption(formGenderField);
    //await this.locators.bloodGroupField.fill(cutomFormFieldAnswer);
    // if (await this.locators.formNext1StepButton.isVisible())
    //   await this.locators.formNext1StepButton.click();
    await this.locators.formNext1StepButton.click();
    // await this.locators.qualificationSelectionButton.waitFor({
    //   state: 'visible',
    // });
    // await this.locators.qualificationSelectionButton.click();
    // await this.locators.formNext2StepButton.click();
    // await this.locators.roleSelectionButton.waitFor({ state: 'visible' });
    // await this.locators.roleSelectionButton.click();
    //await this.locators.formNext3StepButton.click();
    await this.locators.formAvailabilitySelectionButton.waitFor({
      state: 'visible',
    });
    await this.locators.formAvailabilitySelectionButton.click();
    await this.locators.formNext4StepButton.click();
    await this.locators.formGoHomeButton.click();
    await this.locators.opportunityNavbarLink.waitFor({ state: 'visible' });
    await this.locators.opportunityNavbarLink.click();
    await this.page.reload();
    await this.page.waitForLoadState('load');
  }

  async clickOverviewButton() {
    await this.locators.overviewButton.click();
  }

  async myAvailabilityTab() {
    await this.locators.availabilityTab.click();
  }

  async myRolesTab() {
    await this.locators.myRolesTab.click();
  }

  async myQualificationsTab() {
    await this.locators.myQualificationsTab.click();
  }

  async myFormAnswersTab() {
    await this.locators.myFormAnswersTab.click();
  }

  async myDocumentsTab() {
    await this.locators.documentsTab.click();
  }

  async myHoursWorkedTab() {
    await this.locators.hoursWorkedTab.click();
    await this.locators.addHoursWorkedButton.waitFor({ state: 'visible' });
    await this.locators.addHoursWorkedButton.click();
    await this.locators.dateField.waitFor({ state: 'visible' });
    await this.locators.dateField.click();
    await this.locators.todayDateButton.click();
    await this.locators.hoursField.waitFor({ state: 'visible' });
  }

  async addHours(): Promise<{
    addedHours: string;
    addedMinutes: string;
  }> {
    const generatedHours = faker.datatype.number({ min: 1, max: 9 }).toString();
    const generatedMinutes = faker.datatype.number({ min: 1, max: 59 }).toString();
    await this.locators.hoursField.fill(generatedHours);
    await this.locators.minutesField.fill(generatedMinutes);
    await this.locators.hoursSubmitButton.click();
    return {
      addedHours: generatedHours,
      addedMinutes: generatedMinutes,
    };
  }

  async closingOverviewModal() {
    await this.locators.overviewModalOkButton.click();
  }

  async navigateToOpportunityCard(label: string) {
    await this.locators.opportunityCardByTitle(label).waitFor({ state: 'visible' });
    await this.locators.opportunityCardByTitle(label).click();
  }

  async navigateToManagerView() {
    await this.locators.profileIcon.waitFor({ state: 'visible' });
    await this.locators.profileIcon.click();
    await this.locators.volunteerLogoutOption.click();
    await this.locators.oppHomeIcon.waitFor({ state: 'visible' });
    await this.locators.oppHomeIcon.click();
    await this.page.waitForLoadState('load');
    await this.locators.switchToManagerView.waitFor({ state: 'visible' });
    await this.locators.switchToManagerView.click();
    await this.page.waitForLoadState('load');
    const login = new LoginComponent(this.page);
    await login.loginInfo(email, password);
    await this.page.waitForLoadState('load');
  }
  async clickOpportunityByName(addedOpportunityName: string): Promise<void> {
    if (!addedOpportunityName?.trim()) {
      throw new Error('Opportunity name is empty. Cannot locate the row.');
    }

    // const row = this.page
    //   .locator('table tr')
    //   .filter({ has: this.page.getByRole('link', { name: addedOpportunityName }) });

    // await row.waitFor({ state: 'visible', timeout: 10000 });
    // await row.getByRole('link', { name: addedOpportunityName }).click();
    await this.locators.searchField.waitFor({ state: 'visible' });
    await this.locators.searchField.fill(addedOpportunityName);
    await this.locators.firstOppLink.click();
  }

  async openVolunteerList() {
    // await this.locators.volunteersListIcon.waitFor({ state: 'visible' });
    // await this.locators.volunteersListIcon.click();
    await this.locators.peopleTab.waitFor({ state: 'visible' });
    await this.locators.peopleTab.click();
    //await this.locators.volunteersTab.waitFor({ state: 'visible' });
    await this.locators.volunteersTab.click();
  }

  async navigateToRecruitmentTab() {
    await this.locators.publicPageLink.waitFor({ state: 'visible' });
  }

  async signInVolunteerForRemoving() {
    await this.locators.signupButton.click();
    await this.locators.formEmailField.waitFor({ state: 'visible' });
  }

  async fillEmailField(label: string) {
    await this.locators.formEmailField.fill(label);
    await this.locators.emailNextButton.click();
    await this.locators.formPasswordField1.waitFor({ state: 'visible' });
  }

  async fillPasswordField(label: string) {
    await this.locators.formPasswordField1.fill(label);
    await this.locators.formNextButton1.click();
    await this.locators.opportunityNavbarLink.click();
  }

  async navigateToOpp() {
    await this.locators.oppLink.waitFor({ state: 'visible' });
    await this.locators.oppLink.click();
  }
  async closeProfileDetailsTab() {
    await this.locators.doneButton.click();
  }

  async removeFromOpportunityFunctionality() {
    // await this.locators.formNext1StepButton.click();
    // await this.locators.formNext4StepButton.click();
    // await this.locators.formGoHomeButton.waitFor({ state: 'visible' });
    // await this.locators.formGoHomeButton.click();
    await this.locators.removeMeButton.waitFor({ state: 'visible' });
    await this.locators.removeMeButton.click();
    await this.locators.confirmRemoveButton.waitFor({ state: 'visible' });
    await this.locators.confirmRemoveButton.click();
  }

  async navigateToVolunteerProfile() {
    await this.locators.automationTestVolunteer.click();
    await this.locators.profileDetailsTab.click();
  }

  async deletingOpportunity() {
    await this.locators.deleteOpportunityButton.click();
    await this.locators.deleteOpportunityLabel.waitFor({ state: 'visible' });
    await this.locators.deleteOpportunityLabel.fill('DELETE');
    await this.locators.confirmDeleteButton.click();
  }
}
