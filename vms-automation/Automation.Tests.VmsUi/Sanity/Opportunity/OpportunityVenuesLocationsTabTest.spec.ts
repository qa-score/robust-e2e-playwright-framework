import { expect, test, BrowserContext, Page } from '@playwright/test';
import { OpportunityVenuesLocationsComponent } from '../../Locators/OpportunityVenuesLocationsPage';
import { softReloadAdminDashboard } from '../../HelperMethods/Helper';

test.describe('@Sanity - VMS- Opportunity Venues and Locations Tab- Sanity Test', () => {
  let context: BrowserContext;
  let page: Page;
  let opportunityVenuesLocationsPage: OpportunityVenuesLocationsComponent;
  test.beforeAll(async ({ browser }) => {
    context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    page = await context.newPage();
    opportunityVenuesLocationsPage = new OpportunityVenuesLocationsComponent(page);

    // await page.goto(admin_homeUrl);
    // await expect(opportunityVenuesLocationsPage.locators.homeIcon).toBeVisible();

    await softReloadAdminDashboard(page);
  });
  test.afterAll(async () => {
    await context.close();
  });
  test('Opportunties Level Venues & Locations Tab Test', async ({}) => {
    await opportunityVenuesLocationsPage.clickOpportunitiesNavButton();
    await opportunityVenuesLocationsPage.clickOpportunityLink();
    await expect(opportunityVenuesLocationsPage.locators.opportunityNavbarLink).toBeVisible();
    await opportunityVenuesLocationsPage.clickOpportunityVenuesAndLocation().then(async () => {
      await expect(
        opportunityVenuesLocationsPage.locators.opportunityVenuesAndLocationsLink
      ).toHaveText('Places');
    });
    await opportunityVenuesLocationsPage.clickCreateNewVenueButton().then(async () => {
      await opportunityVenuesLocationsPage.fillInVenueDetailsInput().then(async (venueDetails) => {
        await expect(
          page.locator(`//h4[normalize-space()="${venueDetails.venueTitle}"]`)
        ).toHaveText(venueDetails.venueTitle);
        await expect(
          page.locator(
            `//p[@ng-hide='venue.eventVenue.eventVenueNickname == null']//em[@class='ng-binding'][normalize-space()="${venueDetails.venueNickName}"]`
          )
        ).toHaveText(venueDetails.venueNickName);
        await expect(page.locator('//pre[@class="pre-text ng-binding"]')).toHaveText(
          venueDetails.venueDescription
        );
      });
    });
    await opportunityVenuesLocationsPage.clickAddLocation().then(async () => {
      await opportunityVenuesLocationsPage
        .fillInLocationDetailsInput()
        .then(async (locationDetails) => {
          await expect(page.getByText(`${locationDetails.locationTitle}`)).toHaveText(
            locationDetails.locationTitle
          );
          await expect(page.getByText(`${locationDetails.locationNickName}`)).toHaveText(
            locationDetails.locationNickName
          );
          await expect(page.getByText(`${locationDetails.locationDescription}`)).toHaveText(
            locationDetails.locationDescription
          );
          await expect(page.getByText(`${locationDetails.anotherLocationTitle}`)).toHaveText(
            locationDetails.anotherLocationTitle
          );
          await expect(page.getByText(`${locationDetails.anotherLocationNickName}`)).toHaveText(
            locationDetails.anotherLocationNickName
          );
          await expect(page.getByText(`${locationDetails.anotherLocationDescription}`)).toHaveText(
            locationDetails.anotherLocationDescription
          );
        });
    });
    await opportunityVenuesLocationsPage.clickDeleteVenueAndConfirm().then(async () => {
      await expect(opportunityVenuesLocationsPage.locators.createNewVenueButton).toBeVisible();
    });
  });
});
