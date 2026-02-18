import { test, expect, BrowserContext, Page } from '@playwright/test';
import { OpportunitySignupPage } from '../../Locators/OpportunitySignupPage';
import {
  softReloadAdminDashboard,
  adminHash,
  getEventIdFromCreateResponse,
} from '../../HelperMethods/Helper';
test.describe.skip('@Sanity- VMS- Opportunity Signup page - Sanity Tests', () => {
  let context: BrowserContext;
  let page: Page;
  let opportunitySignupPage: OpportunitySignupPage;
  let addedOpportunity = '';
  let addedVolunteerFirstName = '';
  let addedVolunteerLastName = '';
  // let addedVolunteerEmail = '';
  // let addedVolunteerPassword = '';
  //let addedVolunteerBio = '';
  // const addedVolunteerGender = '';
  //const adminBase = adminUrl.split('/#/')[0];
  test.beforeEach(async ({ browser }) => {
    context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    page = await context.newPage();
    opportunitySignupPage = new OpportunitySignupPage(page);

    await softReloadAdminDashboard(page);
    await opportunitySignupPage.clickOpportunitiesNavButton();
  });

  test('Create opportunity, fill out and complete all enabled signup steps and verify signup details in Overview tab.', async ({}) => {
    await expect(opportunitySignupPage.locators.opportunityLink).toBeVisible();
    await opportunitySignupPage.clickOpportunityCard();

    let createdEventId: number | null = null;
    const [response] = await Promise.all([
      page.waitForResponse(
        (res) =>
          res.url().includes('/Events/createEvent') &&
          res.request().method() === 'POST' &&
          res.status() === 201
      ),
      (async () => {
        // await opportunitySignupPage.selectingOrganization();
        const { addedOpportunityName } = await opportunitySignupPage.fillOpportunityName();
        addedOpportunity = addedOpportunityName;
        await opportunitySignupPage.addStartDate();
        await opportunitySignupPage.clickSaveButton();
      })(),
    ]);
    const body = await response.json();
    createdEventId = getEventIdFromCreateResponse(body);
    expect(createdEventId, 'event id should be present').toBeTruthy();

    const eventDetailsUrl = adminHash(`/eventDetails/${createdEventId}/Dashboard`);
    await page.goto(eventDetailsUrl, { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(/\/#\/eventDetails\/\d+\/Dashboard$/);

    // await opportunitySignupPage.openAdditionalDetailsForVolunteerModal();
    // const { contactNameAdded, phoneNumAdded } =
    //   await opportunitySignupPage.fillingAdditionalDetailsForm();
    // await opportunitySignupPage.openDocumentsModal();

    // const { uploadedDocumentTitle } = await opportunitySignupPage.uploadDocuments();
    // await opportunitySignupPage.openFormQuestionsModal();
    //await opportunitySignupPage.enableFormQuestionsForSignupForm();
    await opportunitySignupPage.openSignupWorkflowSettingsModal();
    await opportunitySignupPage.enableSignupWorkflowSettingsForSignupForm();
    //await opportunitySignupPage.enableOpportunitySignupForm();
    // await opportunitySignupPage.navigateToRolesAndQualificationsTab();
    // const { roleNameAdded } = await opportunitySignupPage.addNewRole();
    // const { qualificationNameAdded } = await opportunitySignupPage.addNewQualification();
    await opportunitySignupPage.navigateToGeneralSettingsTab();
    await opportunitySignupPage.enableRemoveFromOpportunitySwitch();
    await opportunitySignupPage.navigateToPublicPageDesignTab();
    const [newTabForPublicPage] = await Promise.all([
      context.waitForEvent('page'),
      opportunitySignupPage.clickPublicPageLink(),
    ]);
    await newTabForPublicPage.waitForLoadState('domcontentloaded');
    opportunitySignupPage = new OpportunitySignupPage(newTabForPublicPage);
    await opportunitySignupPage.logoutOpportunity();
    const { addedFirstName, addedLastName } = await opportunitySignupPage.fillingSignupForm();
    await opportunitySignupPage.completingSignupFormSteps();
    await expect(opportunitySignupPage.locators.overviewButton).toBeVisible();
    await opportunitySignupPage.clickOverviewButton();
    // const privateNameText =
    //   await opportunitySignupPage.locators.privateContactNameText.textContent();
    // //expect(privateNameText).toContain(contactNameAdded);
    //const privatePhoneText = await opportunitySignupPage.locators.phoneNumberText.textContent();
    //expect(privatePhoneText).toContain(phoneNumAdded);
    await opportunitySignupPage.myAvailabilityTab();
    await expect(opportunitySignupPage.locators.allDaySlot).toBeVisible();
    // await opportunitySignupPage.myRolesTab();
    // await opportunitySignupPage.locators.roleText.waitFor({
    //   state: 'visible',
    // });
    //await expect(opportunitySignupPage.locators.roleText).toContainText(roleNameAdded);
    // await opportunitySignupPage.myQualificationsTab();
    // await opportunitySignupPage.locators.qualificationText.waitFor({
    //   state: 'visible',
    // });
    // await expect(opportunitySignupPage.locators.qualificationText).toContainText(
    //   qualificationNameAdded
    // );
    //await opportunitySignupPage.myFormAnswersTab();
    //await expect(opportunitySignupPage.locators.formAnswerColumn).toContainText(addedCustomAnswer);
    //await opportunitySignupPage.myDocumentsTab();
    //await expect(opportunitySignupPage.locators.documentTitle).toContainText(uploadedDocumentTitle);
    await opportunitySignupPage.myHoursWorkedTab();
    const { addedHours, addedMinutes } = await opportunitySignupPage.addHours();
    await expect(opportunitySignupPage.locators.firstRow).toBeVisible();
    const addedTimeLabel = `${addedHours}hr ${addedMinutes}m`;
    await expect(opportunitySignupPage.locators.totalHoursFirstRow).toContainText(addedTimeLabel);
    await opportunitySignupPage.closingOverviewModal();
    addedVolunteerFirstName = addedFirstName;
    addedVolunteerLastName = addedLastName;
    // addedVolunteerEmail = addedEmail;
    // addedVolunteerPassword = addedPassword;
    //addedVolunteerBio = addedBioField;
    //addedVolunteerGender = addedGenderField;
    await context.close();
  });

  test("Verify profile details on volunteer's details page", async () => {
    await opportunitySignupPage.clickOpportunityByName(addedOpportunity);
    await opportunitySignupPage.openVolunteerList();
    await opportunitySignupPage.navigateToVolunteerProfile();
    await expect(opportunitySignupPage.locators.profileDetailsText).toBeVisible();
    await expect(opportunitySignupPage.locators.profileFirstName).toContainText(
      addedVolunteerFirstName
    );
    await expect(opportunitySignupPage.locators.profileLastName).toContainText(
      addedVolunteerLastName
    );
    //await expect(opportunitySignupPage.locators.profileGender).toContainText(addedVolunteerGender);
    //await expect(opportunitySignupPage.locators.profileBio).toContainText(addedVolunteerBio);
    await context.close();
  });

  test('Verify removing volunteer from opportunity functionality', async ({}) => {
    //await opportunitySignupPage.closeProfileDetailsTab();
    await opportunitySignupPage.clickOpportunityByName(addedOpportunity);
    await opportunitySignupPage.navigateToPublicPageDesignTab();
    //await opportunitySignupPage.navigateToRecruitmentTab();
    const [newTabForPublicPage] = await Promise.all([
      context.waitForEvent('page'),
      opportunitySignupPage.clickPublicPageLink(),
    ]);
    await newTabForPublicPage.waitForLoadState('domcontentloaded');
    opportunitySignupPage = new OpportunitySignupPage(newTabForPublicPage);
    // await opportunitySignupPage.logoutOpportunity();
    // await opportunitySignupPage.signInVolunteerForRemoving();
    // await opportunitySignupPage.fillEmailField(addedVolunteerEmail);
    // await opportunitySignupPage.fillPasswordField(addedVolunteerPassword);
    //await opportunitySignupPage.navigateToOpp();
    await opportunitySignupPage.removeFromOpportunityFunctionality();
    await expect(opportunitySignupPage.locators.removeMeButton).toBeVisible();
    await context.close();
  });
});
