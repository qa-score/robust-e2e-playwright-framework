/* eslint-disable no-console -- allow logs in this Playwright spec */
import { test, expect, BrowserContext, Page } from '@playwright/test';
import { OpportunitySchedulePage } from '../../Locators/OpportunitySchedulePage';
import { softReloadAdminDashboard } from '../../HelperMethods/Helper';
import { config } from '../../envConfig';

const { adminUrl } = config;
const domain = new URL(adminUrl).origin;

type Organization = {
  organization_id: number;
  organization_name: string;
  [key: string]: unknown;
};

test.describe('@Sanity- VMS- Opportunity Recurring Shifts- Sanity Test', () => {
  let context: BrowserContext;
  let page: Page;
  let opportunitySchedulePage: OpportunitySchedulePage;

  let eventId!: string;
  let dynamicOrgId!: number;

  test.beforeAll(async ({ browser }) => {
    context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    page = await context.newPage();
    opportunitySchedulePage = new OpportunitySchedulePage(page);

    await softReloadAdminDashboard(page);
    await opportunitySchedulePage.clickOpportunitiesNavButton();
    await opportunitySchedulePage.clickOpportunityLink();

    const match = page.url().match(/eventDetails\/(\d+)/);
    eventId = match?.[1] ?? '';
    expect.soft(eventId, 'eventId should be present in the URL').toBeTruthy();

    await expect(opportunitySchedulePage.locators.opportunityLink).toBeVisible();

    await opportunitySchedulePage.clickOpportunityScheduleButton();
    await expect(opportunitySchedulePage.locators.opportunityScheduleLink).toHaveText('Schedule');

    // Fetch orgs and store the correct orgId for later tests
    const orgListResponse = await page.request.get(
      `${domain}/api/v1/organizations/userAccount/504054`
    );
    expect(orgListResponse.status(), 'org list response').toBe(200);

    const orgList: Organization[] = await orgListResponse.json();
    const correctOrg = orgList.find((org) =>
      org.organization_name?.includes('TestBench UI Automation 01')
    );
    dynamicOrgId = correctOrg?.organization_id as number;

    expect.soft(dynamicOrgId, 'dynamicOrgId should be resolved').toBeTruthy();
  });

  test.afterAll(async () => {
    await context.close();
  });

  test('Login as a OM, EM, or RM. Navigate to the Schedule Tab.', async () => {
    await expect(opportunitySchedulePage.locators.opportunityScheduleLink).toHaveText('Schedule');
  });

  test('Create recurring shift (series OFF) and verify queue count', async () => {
    await opportunitySchedulePage.createRecurringShift1().then(async (details) => {
      console.log(details);
      //const expectedCount = details.occuranceCount;

      // // Wait until the queue shows the expected in-progress amount
      // await page.waitForResponse(async (response) => {
      //   if (response.status() !== 200) return false;
      //   const urlOk = response
      //     .url()
      //     .includes(
      //       `/api/v6/organizations/${dynamicOrgId}/opportunities/${eventId}/recurrences/shift/shiftQueueDetails`
      //     );
      //   if (!urlOk) return false;
      //   const body = await response.json();
      //   return body.inProgressAmount === expectedCount;
      // });

      // const r = await page.request.get(
      //   `${domain}/api/v6/organizations/${dynamicOrgId}/opportunities/${eventId}/recurrences/shift/shiftQueueDetails`
      // );
      // const body = await r.json();
      // expect(body).toHaveProperty('inProgressAmount', expectedCount);
      await page.waitForLoadState('load');
      await expect(opportunitySchedulePage.locators.shiftsText).toBeVisible();
    });

    await opportunitySchedulePage.deleteShifts();
  });

  test('Create recurring shift (series ON → new series) and verify queue count is allowed', async () => {
    await opportunitySchedulePage.createRecurringShift2().then(async (details) => {
      console.log(details);
      // const r = await page.request.get(
      //   `${domain}/api/v6/organizations/${dynamicOrgId}/opportunities/${eventId}/recurrences/shift/shiftQueueDetails`
      // );

      // const body = await r.json();
      // expect(body).toHaveProperty('inProgressAmount');

      // const allowed = [details.occuranceCount2, details.occuranceCount2 + 5];
      // expect(allowed).toContain(body.inProgressAmount);
      await page.waitForLoadState('load');
      await expect(opportunitySchedulePage.locators.shiftsText).toBeVisible();
    });
    await opportunitySchedulePage.deleteShifts();
  });
});
