import { expect, test, BrowserContext, Page } from '@playwright/test';
import { OrganizationReportsComponent } from '../../Locators/OrganizationReportsPage';
import { softReloadAdminDashboard } from '../../HelperMethods/Helper';

test.describe("@Sanity - VMS- 'Organization Reports tab' - Sanity Test", () => {
  let context: BrowserContext;
  let page: Page;
  let organizationReportsPage: OrganizationReportsComponent;

  test.beforeAll(async ({ browser }) => {
    context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    page = await context.newPage();
    organizationReportsPage = new OrganizationReportsComponent(page);
    await softReloadAdminDashboard(page);
  });

  test.afterAll(async () => {
    await context.close();
  });

  test('Navigate to the Reports page.', async () => {
    await organizationReportsPage.navigateToReportsTab();
    await expect(organizationReportsPage.locators.reportsTabNavbarLink).toBeVisible();
  });

  test('At the top of the page, filter the reports by opportunity.', async () => {
    const { clickedOpportunityName } = await organizationReportsPage.applyOpportunityFilter();
    await expect(organizationReportsPage.locators.appliedFilterIcon).toBeVisible();
    const csv = await organizationReportsPage.downloadSchedulesByDateReportForFilters();
    expect(csv.filename).toBe('HighLevel_Schedules_ByOpportunity.csv');
    // Verifying whether the filtered downloaded file has the same opportunity name that we selected while applying filter based on opportunity.

    // A2 = first data row, first column
    expect(csv.rows.length).toBeGreaterThan(0); // A row must exist
    expect(csv.rows[0].length).toBeGreaterThan(0); // A first column must exist

    const a2 = csv.rows[0][0];

    const stripTimezone = (s: string) => s.replace(/\s*\(.*\)\s*$/, '').trim();
    expect(stripTimezone(a2)).toBe(clickedOpportunityName);
    await organizationReportsPage.clearFilters();
  });

  test('At the top of page, filter the reports by date.', async () => {
    await organizationReportsPage.applyDateFilter();
    await expect(organizationReportsPage.locators.appliedFilterIcon).toBeVisible();

    const csv = await organizationReportsPage.downloadSchedulesByDateReportForFilters();
    expect(csv.filename).toBe('HighLevel_Schedules_ByOpportunity.csv');
    await organizationReportsPage.clearFilters();
  });

  test("Download reports against 'Schedule Reports' category", async () => {
    const { scheduleByDatefileName } =
      await organizationReportsPage.downloadSchedulesByDateReport();
    expect(scheduleByDatefileName).toBe('HighLevel_Schedules_ByOpportunity.csv');

    const { scheduleGapReportfileName } = await organizationReportsPage.downloadScheduleGapReport();
    expect(scheduleGapReportfileName).toBe('DeepLevel_ScheduleGap_ByOpportunity.csv');
  });

  test("Download reports against 'Hours Worked' category", async () => {
    const { highLevelHoursWorkedReportfileName } =
      await organizationReportsPage.downloadHighLevelHoursWorkedByVolunteerReport();
    expect(highLevelHoursWorkedReportfileName).toBe('HighLevel_HoursWorked_ByVolunteer_Total.csv');

    // const { highLevelValueOfHoursWorkedReportfileName } =
    //   await organizationReportsPage.downloadHighLevelValueOfHoursWorkedByVolunteerReport();
    // expect(highLevelValueOfHoursWorkedReportfileName).toBe(
    //   'HighLevel_ValueOfHours_ByVolunteer_Total.csv'
    // );

    const { highLevelHoursWorkedLeaderboardReportfileName } =
      await organizationReportsPage.downloadHighLevelHoursWorkedLeaderboardReport();
    expect(highLevelHoursWorkedLeaderboardReportfileName).toBe(
      'HighLevel_HoursWorked_Leaderboard_ByVolunteer_AllVolunteers_Total(all-time!).csv'
    );

    const { midLevelHoursWorkedByVolunteerReportfileName } =
      await organizationReportsPage.downloadMidLevelHoursWorkedByVolunteerReport();
    expect(midLevelHoursWorkedByVolunteerReportfileName).toBe(
      'MidLevel_HoursWorked_ByVolunteer.csv'
    );

    const { deepLevelHoursWorkedByVolunteerReportfileName } =
      await organizationReportsPage.downloadDeepLevelHoursWorkedByVolunteerReport();
    expect(deepLevelHoursWorkedByVolunteerReportfileName).toBe(
      'DeepLevel_HoursWorked_ByVolunteer.csv'
    );

    const { deepLevelGeneralCheckInByVolunteerReportfileName } =
      await organizationReportsPage.downloadDeepLevelGeneralCheckInByVolunteerReport();
    expect(deepLevelGeneralCheckInByVolunteerReportfileName).toBe(
      'DeepLevel_GeneralCheck-inout_ByVolunteer.csv'
    );

    const { deepLevelShiftCheckInByVolunteerReportfileName } =
      await organizationReportsPage.downloadDeepLevelShiftCheckInByVolunteerReport();
    expect(deepLevelShiftCheckInByVolunteerReportfileName).toBe(
      'DeepLevel_ShiftCheck-inout_ByVolunteer.csv'
    );
  });

  test("Download reports against 'Contributions' category", async () => {
    const { highLevelFirstTimeContributionsReportfileName } =
      await organizationReportsPage.downloadHighLevelFirstTimeContributionsSummaryReport();
    expect(highLevelFirstTimeContributionsReportfileName).toBe(
      'HighLevel_FirstTime_Contributions_Total.csv'
    );
  });

  test("Download reports against 'Active Status' category", async () => {
    const { highLevelActiveContributionsStatusReportfileName } =
      await organizationReportsPage.downloadHighLevelActiveContributionStatusSummaryReport();
    expect(highLevelActiveContributionsStatusReportfileName).toContain(
      'HighLevel_ActiveContributionStatus_ByCount_Total'
    );

    const { deepLevelActiveContributionsStatusReportfileName } =
      await organizationReportsPage.downloadDeepLevelActiveContributionStatusSummaryReport();
    expect(deepLevelActiveContributionsStatusReportfileName).toContain(
      'DeepLevel_ActiveContributionStatus_AllLogs(TimelineofChanges)'
    );
  });

  test("Download reports against 'Tags' category", async () => {
    const { highLevelTagAssignmentSummaryReportfileName } =
      await organizationReportsPage.downloadHighLevelTagAssignmentSummaryReport();
    expect(highLevelTagAssignmentSummaryReportfileName).toContain(
      'HighLevel_TagAssignment_ByTag, '
    );

    const { midLevelVolunteersWithTagReportFileName } =
      await organizationReportsPage.downloadMidLevelVolunteersWithTagReport();
    expect(midLevelVolunteersWithTagReportFileName).toContain(
      'MidLevel_TagAssignment_ByVolunteer, '
    );

    const { midLevelOpportunitiesWithTagReportFileName } =
      await organizationReportsPage.downloadMidLevelOpportunitiesWithTagsReport();
    expect(midLevelOpportunitiesWithTagReportFileName).toContain(
      'MidLevel_TagAssignment_ByOpportunities, '
    );

    const { midLevelShiftsWithTagReportFileName } =
      await organizationReportsPage.downloadMidLevelShiftsWithTagsReport();
    expect(midLevelShiftsWithTagReportFileName).toContain('MidLevel_TagAssignment_ByShifts, ');
  });

  test("Download reports against 'Availability' category", async () => {
    const { midLevelAvailabilityByVolunteerReportFileName } =
      await organizationReportsPage.downloadMidLevelAvailabilityByVolunteerReport();
    expect(midLevelAvailabilityByVolunteerReportFileName).toBe(
      'MidLevel_Availability_ByVolunteer.csv'
    );
  });

  test("Download reports against 'Communication Reports' category", async () => {
    const { midLevelSentEmailCommunicationsReportFileName } =
      await organizationReportsPage.downloadMidLevelSentEmailCommunicationsReport();
    expect(midLevelSentEmailCommunicationsReportFileName).toContain('MidLevel_Email_Logs, ');

    const { deepLevelSentEmailCommunicationsReportFileName } =
      await organizationReportsPage.downloadDeepLevelSentEmailCommunicationsReport();
    expect(deepLevelSentEmailCommunicationsReportFileName).toContain('DeepLevel_Email_Logs, ');
  });
});
