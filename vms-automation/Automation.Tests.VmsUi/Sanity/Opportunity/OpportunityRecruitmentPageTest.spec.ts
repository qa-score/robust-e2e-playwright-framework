import { test, expect, BrowserContext, Page } from '@playwright/test';
import { OpportunityRecruitmentPage } from '../../Locators/OpportunityRecruitmentPage';
import { softReloadAdminDashboard } from '../../HelperMethods/Helper';
import { config } from '../../envConfig';

const { adminUrl } = config;
test.describe('@Sanity- VMS- Opportunity Recruitment Tab- Sanity Test', () => {
  let context: BrowserContext;
  let page: Page;
  let opportunityRecruitmentPage: OpportunityRecruitmentPage;

  test.beforeAll(async ({ browser }) => {
    context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    page = await context.newPage();
    opportunityRecruitmentPage = new OpportunityRecruitmentPage(page);
    // await page.goto(admin_homeUrl);
    // await expect(opportunityRecruitmentPage.locators.homeIcon).toBeVisible();

    await softReloadAdminDashboard(page);
    await opportunityRecruitmentPage.clickOpportunitiesNavButton();
    await opportunityRecruitmentPage.clickOpportunityLink();
  });
  test.afterAll(async () => {
    await context.close();
  });
  test('Login as a OM, EM, or RM. Navigate to the Recruitment Tab.', async ({}) => {
    await expect(opportunityRecruitmentPage.locators.opportunityNavbarLink).toBeVisible();
  });
  test('In the signup button state container, turn the signup button state toggle off', async ({}) => {
    await opportunityRecruitmentPage.clickControlsTab();
    await opportunityRecruitmentPage.clickSignupWorkflowTab();
    await opportunityRecruitmentPage.changeSignupStateToggleToOff().then(async () => {
      //await expect(opportunityRecruitmentPage.locators.signupOnText).toHaveText('OFF');
      const [newTabForPublicPage] = await Promise.all([
        page.waitForEvent('popup'),
        opportunityRecruitmentPage.navigateToPublicPageLink(),
      ]);
      await newTabForPublicPage.waitForLoadState('domcontentloaded');
      const publicPage = new OpportunityRecruitmentPage(newTabForPublicPage);
      await publicPage.logoutApp();
      await expect(publicPage.locators.toggleOffSignUpButton).toHaveAttribute(
        'uib-tooltip',
        'Public Registration is CLOSED'
      );
      await newTabForPublicPage.close();
    });
  });
  test('In the signup button state container, turn the signup button state toggle on', async ({}) => {
    await opportunityRecruitmentPage.clickControlsTab();
    await opportunityRecruitmentPage.clickSignupWorkflowTab();
    await opportunityRecruitmentPage.changeSignupStateToggleToOn();
    //await expect(opportunityRecruitmentPage.locators.signupOnText).toHaveText('ON');
    const [newTabForPublicPage] = await Promise.all([
      page.waitForEvent('popup'),
      opportunityRecruitmentPage.navigateToPublicPageLink(),
    ]);
    await newTabForPublicPage.waitForLoadState('domcontentloaded');

    const publicPage = new OpportunityRecruitmentPage(newTabForPublicPage);

    //await publicPage.logoutApp();
    await expect(publicPage.locators.toggleOnSignupButton).toBeVisible();
    await expect(publicPage.locators.toggleOnSignupButton).toBeEnabled();
    await newTabForPublicPage.close();
  });
  test('In the public page toolbox, click Page Settings then check/uncheck the Preview Leaderboard checkbox and click Save', async ({}) => {
    await opportunityRecruitmentPage.clickSettingsTab();
    await opportunityRecruitmentPage.clickPublicPageDesignTab();
    await opportunityRecruitmentPage.openPageSettingsModal().then(async () => {
      await opportunityRecruitmentPage.toggleOnPreviewLeaderboard().then(async () => {
        await page.waitForLoadState('load');
        await expect(opportunityRecruitmentPage.locators.leaderBoardContainer).toBeVisible();
      });
    });
    await opportunityRecruitmentPage.closeModal1();
  });

  test.skip('In the public page toolbox, click Key Information then update address and then click save', async () => {
    await opportunityRecruitmentPage.clickSettingsTab();
    await opportunityRecruitmentPage.clickPublicPageDesignTab();
    await opportunityRecruitmentPage.openKeyInformationModal().then(async () => {
      await opportunityRecruitmentPage.updateAddressField().then(async (addressDetails) => {
        await expect(opportunityRecruitmentPage.locators.publicLinkAddressField).toBeVisible();
        const publicAddressText =
          await opportunityRecruitmentPage.locators.publicLinkAddressField.textContent();
        expect(publicAddressText).toContain(`${addressDetails.addressGenerated}`);
      });
    });
  });

  test('In the public page toolbox, click Page Description then update description field and then click Save', async ({}) => {
    await opportunityRecruitmentPage.clickSettingsTab();
    await opportunityRecruitmentPage.clickPublicPageDesignTab();
    await opportunityRecruitmentPage.openPageDescriptionModal();
    await opportunityRecruitmentPage.addingPageDescription().then(async (details) => {
      await page.waitForLoadState('domcontentloaded');
      const publicDescriptionText =
        await opportunityRecruitmentPage.locators.publicLinkDescriptionField.textContent();
      expect(details).toBeDefined();
      expect(publicDescriptionText).toBeDefined();
    });
  });

  test.skip('In the public page toolbox, click Logo, upload file and Save successfully', async () => {
    await opportunityRecruitmentPage.clickSettingsTab();
    await opportunityRecruitmentPage.clickPublicPageDesignTab();
    await opportunityRecruitmentPage.openLogoModal().then(async () => {
      await opportunityRecruitmentPage.browseAndSaveLogoImage().then(async (logoSourceDetails) => {
        expect(logoSourceDetails.logoImageSource).not.toBeNull();
      });
    });
  });

  test('In the public page toolbox, click Cover Photo, upload file and Save successfully', async () => {
    await opportunityRecruitmentPage.clickSettingsTab();
    await opportunityRecruitmentPage.clickPublicPageDesignTab();
    await opportunityRecruitmentPage.openCoverPhotoModal().then(async () => {
      await opportunityRecruitmentPage.browseAndSaveCoverImage().then(async (sourceDetails) => {
        expect(sourceDetails.imageSource).not.toBeNull();
      });
    });
  });

  test('In the public page toolbox, click Share on Social, and click LinkedIn option', async () => {
    await opportunityRecruitmentPage.clickSettingsTab();
    await opportunityRecruitmentPage.clickPublicPageDesignTab();
    await opportunityRecruitmentPage.openShareOnSocialModal().then(async () => {
      await expect(opportunityRecruitmentPage.locators.linkedInLink).toHaveAttribute(
        'href',
        expect.stringContaining('https://www.linkedin.com/shareArticle')
      );
      await expect(opportunityRecruitmentPage.locators.facebookLink).toHaveAttribute(
        'href',
        expect.stringContaining('http://www.facebook.com/share.php')
      );
      await expect(opportunityRecruitmentPage.locators.twitterLink).toHaveAttribute(
        'href',
        expect.stringContaining('http://twitter.com/home?status=')
      );
      await opportunityRecruitmentPage.clickDoneButton();
    });
  });

  test('In the Key signup links, click public page link', async ({}) => {
    const [newTabForPublicPage] = await Promise.all([
      page.waitForEvent('popup'),
      opportunityRecruitmentPage.navigateToPublicPageLink(),
    ]);
    await newTabForPublicPage.waitForLoadState('domcontentloaded');
    await expect(newTabForPublicPage).toHaveURL(/.*#\/join-party(\?.*)?/);
    await newTabForPublicPage.close();
  });

  test('In the Key signup links, click shift selection link', async ({}) => {
    const [newTabForShiftSelectionPage] = await Promise.all([
      page.waitForEvent('popup'),
      opportunityRecruitmentPage.navigateToShiftSelectionLink(),
    ]);
    await newTabForShiftSelectionPage.waitForLoadState('domcontentloaded');
    await expect(newTabForShiftSelectionPage).toHaveURL(/.*#\/shift-selection(\?.*)?/);
    await newTabForShiftSelectionPage.close();
  });

  test("On the form questions page, checking/unchecking any form questions should show/hide it's section over Preview form", async () => {
    await opportunityRecruitmentPage.clickSettingsTab();
    await opportunityRecruitmentPage.openFormQuestionsSection().then(async () => {
      await opportunityRecruitmentPage.updatingFormQuestionsByEnabling();
      await opportunityRecruitmentPage.openingPreviewForm().then(async () => {
        await expect(opportunityRecruitmentPage.locators.formBioSection).toBeVisible();
      });
      await opportunityRecruitmentPage.locators.formOkButton.click();
      //await opportunityRecruitmentPage.updatingFormQuestionsByDisabling();
    });
  });

  test('On the form questions page, toggling form question as required should show it', async () => {
    // await opportunityRecruitmentPage.clickSettingsTab();
    // await opportunityRecruitmentPage.openFormQuestionsSection().then(async () => {
    await opportunityRecruitmentPage.togglingQuestionAsRequired();
    await opportunityRecruitmentPage.openPreviewForm();
    await expect(opportunityRecruitmentPage.locators.labelWithAsterisk).toBeVisible();
    await opportunityRecruitmentPage.closePreviewForm();
    //});
  });
  test('In the form questions page, adding/deleting custom question should show over Preview form', async () => {
    // await opportunityRecruitmentPage.clickSettingsTab();
    // await opportunityRecruitmentPage.openFormQuestionsSection().then(async () => {
    await opportunityRecruitmentPage.clickAddACustomQuestionButton();
    await opportunityRecruitmentPage.waitForAddAAQuestionComponentToLoad();
    const { addedQuestion } = await opportunityRecruitmentPage.fillQuestion();
    const { addedQuestionNickname } = await opportunityRecruitmentPage.fillQuestionNickName();
    await opportunityRecruitmentPage.selectAnswerType();
    await opportunityRecruitmentPage.clickAddButton();
    await expect(
      opportunityRecruitmentPage.locators.tableLocator.locator('tr', {
        hasText: addedQuestionNickname,
      })
    ).toBeVisible();
    await opportunityRecruitmentPage.locators.previewFormButton.click();
    await page.waitForLoadState('load');
    await expect(opportunityRecruitmentPage.locators.addedQuestionDiv(addedQuestion)).toBeVisible();
    await opportunityRecruitmentPage.locators.formOkButton.click();

    await opportunityRecruitmentPage.clickActionButtonForDeleting(addedQuestionNickname);
    await opportunityRecruitmentPage.clickDeleteButton();
    await expect(
      opportunityRecruitmentPage.locators.tableLocator.locator('tr', {
        hasText: addedQuestionNickname,
      })
    ).toHaveCount(0);
    //});
  });

  test('On the form questions page, editing any question should show in questions table', async () => {
    // await opportunityRecruitmentPage.clickSettingsTab();
    // await opportunityRecruitmentPage.openFormQuestionsSection().then(async () => {
    await opportunityRecruitmentPage.clickActionButtonForEdit();
    await opportunityRecruitmentPage.clickEditButton();
    await opportunityRecruitmentPage.editQuestionField().then(async (details) => {
      await opportunityRecruitmentPage.openFormQuestionsSection();
      const editedNicknameFieldText =
        await opportunityRecruitmentPage.locators.questionLabelForEditing.textContent();
      expect(editedNicknameFieldText).toContain(details.editedNickname);
    });
    //});
  });

  test('On the form questions page, deleting any question should delete it', async ({}) => {
    // await opportunityRecruitmentPage.clickSettingsTab();
    // await opportunityRecruitmentPage.openFormQuestionsSection();
    await opportunityRecruitmentPage.clickActionButtonForDelete();
    await opportunityRecruitmentPage.clickDeleteButtonForDeleting();
    await expect(opportunityRecruitmentPage.locators.questionLabelForDeleting).toBeVisible();
  });

  test('On the Signup Workflow Settings page, checking/unchecking any option, should show/hide it in workflow Summary', async () => {
    await opportunityRecruitmentPage.openSignupWorkflowSettingsModal().then(async () => {
      await opportunityRecruitmentPage.updatingSignupWorkFlowSteps().then(async () => {
        await expect(opportunityRecruitmentPage.locators.qualificationsSwitch).toBeVisible();
        await expect(opportunityRecruitmentPage.locators.formQuestionsSwitch).toBeVisible();
      });
    });
  });

  test.skip('In the additional details for volunteers form, update contact name field and save updation', async ({
    request,
  }) => {
    await opportunityRecruitmentPage.openAdditionalDetailsForVolumnteersModal();
    const nameDetails = await opportunityRecruitmentPage.updatingPrivateContactName();
    const currentUrl = page.url();
    const eventIdMatch = currentUrl.match(/eventDetails\/(\d+)/);
    const eventId = eventIdMatch?.[1];
    const domain = new URL(adminUrl).origin;
    const requestUrl = `${domain}/Events/${eventId}/eventAdditionalDetails/`;
    await expect
      .poll(
        async () => {
          const response = await request.get(requestUrl);
          const responseBody = await response.json();
          return responseBody.private_event_contact_name;
        },
        {
          timeout: 2000,
          intervals: [500],
        }
      )
      .toBe(nameDetails.addedContactName);
  });
});
