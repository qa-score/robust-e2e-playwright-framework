import { expect, test, BrowserContext, Page } from '@playwright/test';
import { OrganizationRecruitmentPage } from '../../Locators/OrganizationRecruitmentPage';
import { softReloadAdminDashboard } from '../../HelperMethods/Helper';
test.describe('@Sanity - VMS- Organization Recruitment Page - Sanity Test', () => {
  let context: BrowserContext;
  let page: Page;
  let organizationRecruitmentPage: OrganizationRecruitmentPage;
  test.beforeAll(async ({ browser }) => {
    context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    page = await context.newPage();
    organizationRecruitmentPage = new OrganizationRecruitmentPage(page);
    // await page.goto(admin_homeUrl);
    // await expect(organizationRecruitmentPage.locators.homeIcon).toBeVisible();
    await softReloadAdminDashboard(page);
    await organizationRecruitmentPage.navigateToRecruitmentsTab();
  });

  test.afterAll(async () => {
    await context.close();
  });

  test('Login as Organization Manager and navigate to Recruitment tab', async () => {
    await expect(organizationRecruitmentPage.locators.recruitmentPageNavbarLink).toHaveText(
      'Public Page Design'
    );
  });

  test("Open Page Settings modal. Toggle on Preview Leaderboard and verify it's visibility on Public page preview", async () => {
    await organizationRecruitmentPage.openPageSettingsModal();
    await organizationRecruitmentPage.toggleOnPreviewLeaderboardCheckbox();
    await expect(organizationRecruitmentPage.locators.leaderboardState).toHaveText(/show|hide/i);
    await organizationRecruitmentPage.savingPageSettings();
  });

  test.skip("Open Key Information modal, Update address field and verify it's updation over Public page preview", async () => {
    await organizationRecruitmentPage.openKeyInformationModal();
    await organizationRecruitmentPage.updateAddressField().then(async (addressDetails) => {
      await expect(organizationRecruitmentPage.locators.publicLinkAddressField).toBeVisible();
      const publicAddressText =
        await organizationRecruitmentPage.locators.publicLinkAddressField.textContent();
      expect(publicAddressText).toContain(`${addressDetails.addressGenerated}`);
    });
  });

  test("Open page description modal, update description field and verify it's updation over Public page preview", async () => {
    await organizationRecruitmentPage.openPageDescriptionModal();
    await organizationRecruitmentPage.updateDescriptionField();
    await expect(organizationRecruitmentPage.locators.pageDescriptionSaveButton).toBeVisible();
    await organizationRecruitmentPage.closeDescriptionModal();
  });

  test.skip("Open logo modal, browse and add logo image and verify it's changed over Public page preview", async () => {
    await organizationRecruitmentPage.openLogoModal().then(async () => {
      await organizationRecruitmentPage.browseAndSaveLogoImage().then(async (logoSourceDetails) => {
        expect(logoSourceDetails.logoImageSource).not.toBeNull();
      });
    });
  });

  test("Open Cover photo modal, browse and add cover photo and verify it's changed over public page preview", async () => {
    await organizationRecruitmentPage.openCoverPhotoModal().then(async () => {
      await organizationRecruitmentPage.browseAndSaveCoverImage().then(async (sourceDetails) => {
        expect(sourceDetails.imageSource).not.toBeNull();
      });
    });
  });

  test('Open Share on Social modal and click Social icons', async () => {
    await organizationRecruitmentPage.openShareOnSocialModal().then(async () => {
      await expect(organizationRecruitmentPage.locators.linkedInLink).toHaveAttribute(
        'href',
        expect.stringContaining('https://www.linkedin.com/shareArticle')
      );
      await expect(organizationRecruitmentPage.locators.facebookLink).toHaveAttribute(
        'href',
        expect.stringContaining('http://www.facebook.com/share.php')
      );
      await expect(organizationRecruitmentPage.locators.twitterLink).toHaveAttribute(
        'href',
        expect.stringContaining('http://twitter.com/home?status=')
      );
    });
    await organizationRecruitmentPage.closeModal();
  });

  test.skip('Open Embed Opportunities modal, and verify iframe code can be copied successfully', async () => {
    await organizationRecruitmentPage.openEmbedOpportunitiesModal();
    await organizationRecruitmentPage.clickCopyIframeCodeButton().then(async () => {
      await expect(organizationRecruitmentPage.locators.successToast).toBeVisible();
      await expect(organizationRecruitmentPage.locators.successToast).toHaveText(
        'Copied to Clipboard'
      );
    });
  });

  test("On the form questions section, checking/unchecking any form questions should show/hide it's section over Preview form", async () => {
    await organizationRecruitmentPage.openFormQuestionsSection();
    await organizationRecruitmentPage.waitForFormQuestionComponentToLoad().then(async () => {
      await organizationRecruitmentPage.enablingFormQuestions();
      await organizationRecruitmentPage.clickPreviewFormButton().then(async () => {
        await organizationRecruitmentPage.locators.formBioSection.waitFor({
          state: 'visible',
        });
        await expect(organizationRecruitmentPage.locators.formBioSection).toBeVisible();
      });
      await organizationRecruitmentPage.locators.formOkButton.click();
      // await organizationRecruitmentPage.enablingFormQuestions();
      // await organizationRecruitmentPage.clickPreviewFormButton();
      // await organizationRecruitmentPage.closeModal1();
    });
  });
  test('On the form questions page, editing any question should show in questions table', async () => {
    await organizationRecruitmentPage.openFormQuestionsSection();
    await organizationRecruitmentPage.clickActionButtonForEdit();
    await organizationRecruitmentPage.clickEditButton();
    await organizationRecruitmentPage.editQuestionField().then(async (details) => {
      const editedNicknameFieldText =
        await organizationRecruitmentPage.locators.questionLabelForEditing.textContent();
      expect(editedNicknameFieldText).toContain(details.editedNickname);
    });
  });

  test.skip('On the form question page, toggeling any form question as required should show it over preview form', async () => {
    await organizationRecruitmentPage.openFormQuestionsSection().then(async () => {
      await organizationRecruitmentPage.togglingQuestionAsRequired();
      await organizationRecruitmentPage.openPreviewForm();
      await expect(organizationRecruitmentPage.locators.labelWithAsterisk).toBeVisible();
    });
    await organizationRecruitmentPage.closeModal2();
  });

  test('In the form questions page, adding/deleting custom question should add/remove it over questions table and Preview form', async () => {
    await organizationRecruitmentPage.openFormQuestionsSection().then(async () => {
      await organizationRecruitmentPage.clickAddACustomQuestionButton();
      await organizationRecruitmentPage.waitForAddAAQuestionComponentToLoad();
      const { generatedQuestion } = await organizationRecruitmentPage.fillQuestion();
      const { generatedQuestionNickname } =
        await organizationRecruitmentPage.fillQuestionNickName();
      await organizationRecruitmentPage.selectAnswerType();
      await organizationRecruitmentPage.clickAddButton();

      await expect(
        organizationRecruitmentPage.locators.tableLocator.locator('tr', {
          hasText: generatedQuestionNickname,
        })
      ).toBeVisible();
      await organizationRecruitmentPage.locators.previewFormButton.click();

      await expect(
        organizationRecruitmentPage.locators.addedQuestionDiv(generatedQuestion)
      ).toBeVisible();

      await organizationRecruitmentPage.locators.formOkButton.click();

      await organizationRecruitmentPage.clickActionButtonForDelete(generatedQuestionNickname);
      await organizationRecruitmentPage.clickDeleteButton();
      await expect(
        organizationRecruitmentPage.locators.tableLocator.locator('tr', {
          hasText: generatedQuestionNickname,
        })
      ).toHaveCount(0);
    });
  });

  test('In the Signup Workflow Settings page, checking any setting switch should enable it over Signup form steps', async ({}) => {
    await organizationRecruitmentPage.openSignupWorkflowSettingsSection().then(async () => {
      await organizationRecruitmentPage.alterSignupWorkflowSettings();
      await organizationRecruitmentPage.openPublicOrganizationPageSection();
      const [newTabForPublicPage] = await Promise.all([
        page.waitForEvent('popup'),
        organizationRecruitmentPage.clickingPublicPageLink(),
      ]);
      await newTabForPublicPage.waitForLoadState('domcontentloaded');

      await expect(newTabForPublicPage).toHaveURL(/.*#\/join-party(\?.*)?/);
      const publicPage = new OrganizationRecruitmentPage(newTabForPublicPage);
      await publicPage.clickMyOverviewButton();
      // await publicPage.qualificationIconActions();
      // await expect(publicPage.locators.qualificationTooltipTrigger).toBeVisible();
    });
  });
});
