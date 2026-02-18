import { test, expect, BrowserContext, Page } from '@playwright/test';
import { OrganizationNotificationComponent } from '../../Locators/OrganizationNotificationsPage';
import { softReloadAdminDashboard } from '../../HelperMethods/Helper';
import { config } from '../../envConfig';

const { email, password } = config;

test.describe("@Sanity - VMS- 'Organization Notifications' Page- Sanity Test", () => {
  let context: BrowserContext;
  let page: Page;
  let organizationNotificationPage: OrganizationNotificationComponent;

  test.beforeAll(async ({ browser }) => {
    context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    page = await context.newPage();
    organizationNotificationPage = new OrganizationNotificationComponent(page);

    await softReloadAdminDashboard(page);
  });

  test.afterAll(async () => {
    await context.close();
  });

  test('Navigate to Notifications tab at organizational level', async () => {
    await organizationNotificationPage.navigateToOrganizationNotificationsTab();
    await expect(organizationNotificationPage.locators.notificationsTabNavbarLink).toBeVisible();
  });

  test('Turn the toggles on for both bell and email notifications for signing up to an Organization', async () => {
    //await organizationNotificationPage.turnOnNotificationsForSignUp();
    await expect(organizationNotificationPage.locators.signUpSendEmailInput).toBeChecked();
    await expect(organizationNotificationPage.locators.signUpBellInput).toBeChecked();
  });

  test('As an admin, set the Org to ‘Manual Approval’ on the Controls tab', async () => {
    await organizationNotificationPage.navigateToSignupWorkflowTab();
    await organizationNotificationPage.turnOnManualApprovals();
    await organizationNotificationPage.turnOnSignupButtonStateSwitch();
    await expect(organizationNotificationPage.locators.manualApprovalCheckbox).toBeChecked();
  });

  test.skip('Login as a volunteer and signup for the Org via the Organization Public Page. Verify it should trigger the bell notifications for Apply scenario for added email over manager account', async () => {
    await organizationNotificationPage.navigateToPublicPageDesignTab();
    await organizationNotificationPage.openPublicPageForOrganization();
    await expect(page).toHaveURL(/#\/join-party(\?.*)?/);
    await organizationNotificationPage.logoutOrganization();
    const { addedEmail } = await organizationNotificationPage.fillingSignupForm();
    await organizationNotificationPage.logoutOrganization();
    await organizationNotificationPage.loginManager();
    await organizationNotificationPage.loginInfo(email, password);
    await organizationNotificationPage.navigationamongTabsForApplying();
    await organizationNotificationPage.openNotificationsSection();
    const emailInNotification = await organizationNotificationPage.getEmailFromFirstNotification();
    expect(emailInNotification).toBe(addedEmail);
  });

  test('Turn the toggles on for both bell and email notifications for applying to an Organization', async () => {
    await organizationNotificationPage.navigateToOrganizationNotificationsTab();
    //await organizationNotificationPage.turnOnNotificationsForApplying();
    await expect(organizationNotificationPage.locators.applySendEmailInput).toBeChecked();
    await expect(organizationNotificationPage.locators.applyNotificationBellInput).toBeChecked();
  });

  test('As an admin, set the Org to ‘Automatic Approval’ on the Controls tab', async () => {
    await organizationNotificationPage.navigateToSignupWorkflowTab();
    await organizationNotificationPage.turnOnAutomaticApprovals();
    await expect(organizationNotificationPage.locators.automaticApprovalCheckbox).toBeChecked();
  });

  test.skip('Login as a volunteer and signup for the Org via the Organization Public Page. Verify it should trigger the bell notifications for Signup scenario for added email over manager account', async () => {
    await organizationNotificationPage.navigateToPublicPageDesignTab();
    await organizationNotificationPage.openPublicPageForOrganization();
    await expect(page).toHaveURL(/#\/join-party(\?.*)?/);
    await organizationNotificationPage.logoutOrganization();
    const { addedEmail } = await organizationNotificationPage.fillingSignupForm();
    await organizationNotificationPage.logoutOrganization();
    await organizationNotificationPage.loginManager();
    await organizationNotificationPage.loginInfo(email, password);
    await organizationNotificationPage.openNotificationsSection();
    const emailInNotification = await organizationNotificationPage.getEmailFromFirstNotification();
    expect(emailInNotification).toBe(addedEmail);
  });
});
