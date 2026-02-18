import { expect, test, BrowserContext, Page } from '@playwright/test';
import { OrganizationOpportunityPage } from '../../Locators/OrganizationOpportunityPage';
import { softReloadAdminDashboard } from '../../HelperMethods/Helper';
test.describe('@Sanity - VMS- Organization Opportunity Page - Sanity Test', () => {
  let context: BrowserContext;
  let page: Page;
  let organizationOpportunityPage: OrganizationOpportunityPage;
  test.beforeAll(async ({ browser }) => {
    context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    page = await context.newPage();
    organizationOpportunityPage = new OrganizationOpportunityPage(page);
    // await page.goto(admin_homeUrl);
    // await expect(organizationOpportunityPage.locators.homeIcon).toBeVisible();

    await softReloadAdminDashboard(page);
    await organizationOpportunityPage.navigateToOrganizationOpportunityTab();
  });

  test.afterAll(async () => {
    await context.close();
  });

  test('Verify navigation to Opportunity tab', async () => {
    await expect(organizationOpportunityPage.locators.opportunityPageNavbarLink).toHaveText(
      'Opportunities'
    );
  });

  test('Create new opportunity and verify it by searching for it in search label', async () => {
    await organizationOpportunityPage.openCreateOpportunityModal();
    const { nameGenerated } = await organizationOpportunityPage.fillOpportunityNameField();
    await organizationOpportunityPage.addStartDate();
    await organizationOpportunityPage.clickOpportunitySaveButton();

    await organizationOpportunityPage.clickSearchField(nameGenerated);
    await expect(
      organizationOpportunityPage.locators.rowLocatorByName(nameGenerated)
    ).toBeVisible();
  });

  test('Apply filters present in Opportunity Listing category and verify results', async () => {
    await organizationOpportunityPage.opportunityListingFilterCategory();

    await organizationOpportunityPage.clickOpportunityDateRangeFilter();
    await organizationOpportunityPage.applyingStartsOnFilter().then(async () => {
      await expect(organizationOpportunityPage.locators.filterText).toBeVisible();
      await organizationOpportunityPage.locators.clearFilterButton.click();
    });

    await organizationOpportunityPage.clickCurrentFilter();
    await organizationOpportunityPage.applyingOpportunitiesHappeningNowFilter().then(async () => {
      await expect(organizationOpportunityPage.locators.filterText).toBeVisible();
      await organizationOpportunityPage.locators.clearFilterButton.click();
    });

    await organizationOpportunityPage.clickVisibilityOFOpportunityFilter();
    await organizationOpportunityPage.applyingHiddenFilter().then(async () => {
      await expect(organizationOpportunityPage.locators.filterText).toBeVisible();
      await organizationOpportunityPage.locators.clearFilterButton.click();
    });

    await organizationOpportunityPage.clicksignupApplicationPeriodFilter();
    await organizationOpportunityPage.applyingStartsONFilter().then(async () => {
      await expect(organizationOpportunityPage.locators.filterText).toBeVisible();
      await organizationOpportunityPage.locators.clearFilterButton.click();
    });

    await organizationOpportunityPage.clicksignupApplicationPeriodStatusFilter();
    await organizationOpportunityPage.applyinghasASignupApplicationPeriodFilter().then(async () => {
      await expect(organizationOpportunityPage.locators.filterText).toBeVisible();
      await organizationOpportunityPage.locators.clearFilterButton.click();
    });
  });

  test('Apply filters present in Opportunity Settings category and verify results', async () => {
    await organizationOpportunityPage.opportunitySettingsFilterCategory();

    await organizationOpportunityPage.clickMinMAxVolunteersInCategoryFilter();
    await organizationOpportunityPage.applyingbelowMinimumFilter().then(async () => {
      await expect(organizationOpportunityPage.locators.filterText).toBeVisible();
      await organizationOpportunityPage.locators.clearFilterButton.click();
    });

    // await organizationOpportunityPage.clickSignupButtonStateFilter();
    // await organizationOpportunityPage.applyingIsOpenRadioButtonFilter().then(async () => {
    //   await expect(organizationOpportunityPage.locators.filterText).toBeVisible();
    //   await organizationOpportunityPage.locators.clearFilterButton.click();
    // });

    await organizationOpportunityPage.clickGoLiveFilter();
    await organizationOpportunityPage.applyingIsOnFilter().then(async () => {
      await expect(organizationOpportunityPage.locators.filterText).toBeVisible();
      await organizationOpportunityPage.locators.clearFilterButton.click();
    });

    await organizationOpportunityPage.clickSignupWorkflowSettingsFilter();
    await organizationOpportunityPage.applyingIsONFilter().then(async () => {
      await expect(organizationOpportunityPage.locators.filterText).toBeVisible();
      await organizationOpportunityPage.locators.clearFilterButton.click();
    });

    await organizationOpportunityPage.clickgeneralCheckInFilter();
    await organizationOpportunityPage.applyingIsOnFilter().then(async () => {
      await expect(organizationOpportunityPage.locators.filterText).toBeVisible();
      await organizationOpportunityPage.locators.clearFilterButton.click();
    });

    await organizationOpportunityPage.clickShiftCheckInLink();
    await organizationOpportunityPage.applyingIsOnFilter().then(async () => {
      await expect(organizationOpportunityPage.locators.filterText).toBeVisible();
      await organizationOpportunityPage.locators.clearFilterButton.click();
    });

    await organizationOpportunityPage.clickGeoLocationTrackingFilter();
    await organizationOpportunityPage.applyingIsOnFilter().then(async () => {
      await expect(organizationOpportunityPage.locators.filterText).toBeVisible();
      await organizationOpportunityPage.locators.clearFilterButton.click();
    });

    await organizationOpportunityPage.clickSelfTrackingHoursWorkedFilter();
    await organizationOpportunityPage.applyingCanTrackTheirOwnHoursFilter().then(async () => {
      await expect(organizationOpportunityPage.locators.filterText).toBeVisible();
      await organizationOpportunityPage.locators.clearFilterButton.click();
    });
  });

  test('Apply filters present in Tag based category and verify results', async () => {
    await organizationOpportunityPage.tagBasedFilterCategory();

    await organizationOpportunityPage.clickTagFilter();
    await organizationOpportunityPage.applyingTagFilter().then(async () => {
      await expect(organizationOpportunityPage.locators.filterText).toBeVisible();
      await organizationOpportunityPage.locators.clearFilterButton.click();
    });
  });
  test('Click Actions button and then copy the opportunity', async () => {
    await organizationOpportunityPage.hoverFirstRecordOfOpportunity();
    await organizationOpportunityPage.clickActionsButton();
    await organizationOpportunityPage.clickCopyOpportunityButton();
    await organizationOpportunityPage.copyingOpportunity();
    await organizationOpportunityPage.clickCopyOkButton();

    await expect(organizationOpportunityPage.locators.tableLocator).toBeVisible();
  });

  test('Click Actions button and then verify the Overview tab data', async () => {
    //await organizationOpportunityPage.locators.copyOkButton.click();
    await organizationOpportunityPage.opportunitySettingsFilterCategory();
    await organizationOpportunityPage.tagBasedFilterCategory();
    await organizationOpportunityPage.hoverFirstRecordOfOpportunity();
    await organizationOpportunityPage.clickActionsButton();
    await organizationOpportunityPage.clickViewOverviewButton();
    await organizationOpportunityPage.clickOverviewTab().then(async () => {
      await expect(organizationOpportunityPage.locators.publicLinkField).toBeVisible();
    });

    await organizationOpportunityPage.clickPageSettingsTab().then(async () => {
      await expect(organizationOpportunityPage.locators.primaryManagerField).toBeVisible();
    });

    await organizationOpportunityPage.clickKeyInformationTab().then(async () => {
      await expect(organizationOpportunityPage.locators.opportunityNameField).toBeVisible();
    });

    await organizationOpportunityPage.clickTagsTab().then(async () => {
      await expect(organizationOpportunityPage.locators.tableField).toBeVisible();
    });

    await organizationOpportunityPage.clickShiftAndScheduleSettingsTab().then(async () => {
      await expect(organizationOpportunityPage.locators.dateField).toBeVisible();
    });

    await organizationOpportunityPage.clickGeneralSettingsTab().then(async () => {
      //await expect(organizationOpportunityPage.locators.closedField).toBeVisible();
    });

    await organizationOpportunityPage.clickNotificationSettingsTab().then(async () => {
      await expect(organizationOpportunityPage.locators.notificationsField).toBeVisible();
    });

    await organizationOpportunityPage.clickAttendanceSettingsTab().then(async () => {
      await expect(organizationOpportunityPage.locators.attendanceField).toBeVisible();
    });

    await organizationOpportunityPage.clickSignupWorkflowSettingsTab().then(async () => {
      await expect(organizationOpportunityPage.locators.signupField).toBeVisible();
    });

    await organizationOpportunityPage.clickVisibilityOfOpportunityTab().then(async () => {
      await expect(organizationOpportunityPage.locators.opportunityField).toBeVisible();
    });
    await organizationOpportunityPage.closeModal();
  });

  test('Click Actions button and then verify the Access tab data', async () => {
    await organizationOpportunityPage.hoverFirstRecordOfOpportunity();
    await organizationOpportunityPage.clickActionsButton();
    await organizationOpportunityPage.clickAccessButton().then(async () => {
      await expect(organizationOpportunityPage.locators.accessPageText).toBeVisible();
    });
  });

  test('Click Actions button and then verify the Opportunity Schedule tab data', async () => {
    await organizationOpportunityPage.navigateToOppPage();
    await organizationOpportunityPage.hoverFirstRecordOfOpportunity();
    await organizationOpportunityPage.clickActionsButton();
    await organizationOpportunityPage.clickOpportunityScheduleButton().then(async () => {
      await expect(organizationOpportunityPage.locators.schedulePageText).toBeVisible();
    });
  });

  test('Click Actions button and then verify the Opportunity Volunteer tab data', async () => {
    await organizationOpportunityPage.navigateToOppPage();
    await organizationOpportunityPage.hoverFirstRecordOfOpportunity();
    await organizationOpportunityPage.clickActionsButton();
    await organizationOpportunityPage.clickOpportunityVolunteerListButton().then(async () => {
      await expect(organizationOpportunityPage.locators.volunteerPageText).toBeVisible();
    });
  });

  test('Select an opportunity and edit general settings in Actions tab', async () => {
    await organizationOpportunityPage.navigateToOppPage();
    await organizationOpportunityPage.selectOpportunity();
    await organizationOpportunityPage.clickTakeActionButton();
    await organizationOpportunityPage.clickEditGeneralSettingsButton();
    await organizationOpportunityPage.editGeneralSettings();
    await organizationOpportunityPage.clearOpportunitySelection();
    await organizationOpportunityPage.generalSettingsTabNavigation();
    await expect(organizationOpportunityPage.locators.closedButtonStateText).toBeVisible();
    await organizationOpportunityPage.closeModal1();
  });

  test('Select an opportunity and assign tags in Actions tab', async () => {
    await organizationOpportunityPage.clickCopyOksButton();
    await organizationOpportunityPage.clickHideFiltersButton();
    //await organizationOpportunityPage.selectOpportunity();
    await organizationOpportunityPage.clickTakeActionButton();
    await organizationOpportunityPage.clickAssignTagsButton();
    const { tagText } = await organizationOpportunityPage.assignTags();
    await organizationOpportunityPage.tagTabNavigation().then(async () => {
      await expect(organizationOpportunityPage.locators.tagLabelInTabText).toHaveText(tagText);
    });
  });

  test('Select an opportunity and delete it in Actions tab', async () => {
    await organizationOpportunityPage.closeModal();
    const rowText = await organizationOpportunityPage.locators.rowLocatorForDelete.innerText();
    await organizationOpportunityPage.selectOpportunityForDeleting();
    await organizationOpportunityPage.clickTakeActionButton();
    await organizationOpportunityPage.deleteOpportunity().then(async () => {
      await expect(organizationOpportunityPage.locators.opportunityTable).not.toContainText(
        rowText
      );
    });
  });
});
