import { test, expect, BrowserContext, Page } from '@playwright/test';
import { OrganizationSignupComponent } from '../../Locators/OrganizationSignupPage';
import { softReloadAdminDashboard } from '../../HelperMethods/Helper';
import { config } from '../../envConfig';

const { email, password } = config;

test.describe.skip("@Sanity - VMS- 'Organization Signup' Page- Sanity Test", () => {
  let context: BrowserContext;
  let page: Page;
  let organizationSignupPage: OrganizationSignupComponent;
  //const addedQualification = '';
  let addedOrganizationSite = '';
  let addedPhonePattern = '';
  let addedOrganizationSignupEmail = '';
  let addedVolunteerFirstName = '';
  let addedVolunteerLastName = '';

  test.beforeAll(async ({ browser }) => {
    context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    page = await context.newPage();
    organizationSignupPage = new OrganizationSignupComponent(page);

    await softReloadAdminDashboard(page);
  });

  test.afterAll(async () => {
    await context.close();
  });

  test('As a volunteer, navigate to the Organization public page using the public page link.', async () => {
    await organizationSignupPage.navigateToSignupWorkflowTab();
    //await organizationSignupPage.checkSignupConfigurationsStates();
    await organizationSignupPage.navigateToPublicPageDesignTab();
    await expect(organizationSignupPage.locators.publicPageDesignTabNavbarLink).toBeVisible();
    const { addedOrganizationWebsite } = await organizationSignupPage.getOrganizationInfo();
    addedOrganizationSite = addedOrganizationWebsite;

    const { addedOrganizationPhone } = await organizationSignupPage.getOrganizationPhoneNum();
    addedPhonePattern = addedOrganizationPhone;
    await organizationSignupPage.openPublicPageForOrganization();
    await expect(page).toHaveURL(/#\/join-party(\?.*)?/);
  });

  test('Click the signup button. Fill out and complete all enabled signup steps.', async () => {
    await organizationSignupPage.logoutOrganization();
    await expect(organizationSignupPage.locators.organizationSignupButton).toBeVisible();
    await organizationSignupPage.clickSignupButton();
    const { addedEmail, addedfirstName, addedLastName } =
      await organizationSignupPage.fillingSignupForm();
    //addedQualification = selectedQualification;
    addedOrganizationSignupEmail = addedEmail;
    addedVolunteerFirstName = addedfirstName;
    addedVolunteerLastName = addedLastName;
  });
  test('Navigate back to the Org Public Page. Click the ‘My Overview’ button.', async () => {
    await organizationSignupPage.navigationToMyOverviewTab();
    // await expect(organizationSignupPage.locators.qualificationRowText).toHaveText(
    //   addedQualification
    // );
    await expect(organizationSignupPage.locators.modalOkButton).toBeVisible();
    await organizationSignupPage.closeOverviewModal();
  });

  test('View the Org Public Page again. The email, phone number will be shown.', async () => {
    const publiclink = await organizationSignupPage.getPublicPageWebsiteText();
    expect(publiclink).toBe(addedOrganizationSite);
    const { publicPreviewPhone } = await organizationSignupPage.getPublicPagePhoneNum();
    expect(publicPreviewPhone).toBe(addedPhonePattern);
  });

  test('Login as an Org Manager on the Admin experience, navigate to the Org Staff List. The Org Manager will be able to view the new staff member in the Staff List', async () => {
    await organizationSignupPage.logoutOrganization();
    await organizationSignupPage.navigateToHomeScreen();
    await organizationSignupPage.loginManagerNavigation();
    await organizationSignupPage.loginManager(email, password);
    await organizationSignupPage.navigateToOrganizationVolunteerProfile();
    await organizationSignupPage.searchVolunteerByName(addedOrganizationSignupEmail);
    await organizationSignupPage.navigateToProfileDetailsTab();
    const { volunteerFirstName, volunteerLastName } =
      await organizationSignupPage.getProfileDetails();
    expect(volunteerFirstName).toBe(addedVolunteerFirstName);
    expect(volunteerLastName).toBe(addedVolunteerLastName);
    await organizationSignupPage.closeDetailsModal();
  });
});
