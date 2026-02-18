import { Page, expect } from '@playwright/test';

export class OpportunityVenuesLocationsComponent {
  constructor(private page: Page) {}

  locators = {
    organizationNavbarLink: this.page.getByTestId('vms__main-navbar_link_26861'),
    opportunityButton: this.page.getByRole('link', { name: 'Opportunities' }),
    opportunityLink: this.page.getByTestId('vms__main-navbar_link_29814'),
    selectOpportunity: this.page
      .locator('[data-testid^="vms__organization-event_table_"] tbody tr')
      .first()
      .locator('a[data-testid^="vms__organization-event_link_"]'),
    settingsTab: this.page.getByRole('button', { name: /^settings$/i }),
    opportunityNavbarLink: this.page.getByTestId('vms__main-navbar_link_33394'),
    opportunityVenuesAndLocationsLink: this.page.getByTestId('vms__main-navbar_link_35298'),
    opportuntiyDetailsButton: this.page.locator('event-preview-card .event-card').first(),
    opportunityVenuesAndLocationButton: this.page.getByRole('link', {
      name: 'Places',
      exact: true,
    }),
    createNewVenueButton: this.page.getByTestId('vms__event-details-venues_link_1534'),
    addNewVenueButton: this.page.getByTestId('vms__event-details-venues_link_2094'),
    venueTitle: this.page.getByTestId('vms__venue-location-popup_input_1964'),
    venueNickName: this.page.getByTestId('vms__venue-location-popup_input_2694'),
    venueDescription: this.page.locator('#venueDescription'),
    venueModalSaveButton: this.page.getByTestId('vms__venue-location-popup_button_12910'),
    venueDetailsSidePanel: this.page.getByTestId('vms__event-details-venues_link_3068'),
    addLocation: this.page.getByTestId('vms__event-details-venues_button_4145'),
    locationTitle: this.page.getByTestId('vms__venue-location-popup_input_8575'),
    locationNickname: this.page.getByTestId('vms__venue-location-popup_input_9351'),
    locationDescription: this.page.locator('#locationDescription'),
    locationModalSaveButton: this.page.getByTestId('vms__venue-location-popup_button_12910'),
    anotherLocationButton: this.page.getByTestId('vms__venue-location-popup_button_12189'),
    anotherLocationTitle: this.page.locator('(//input[@name="locationName1"])[1]'),
    anotherLocationNickName: this.page.locator('(//input[@name="locationNickName1"])[1]'),
    anotherLocationDescription: this.page.locator('(//textarea[@id="locationDescription"])[2]'),
    acitonsDropdown: this.page.getByRole('button', { name: 'Actions' }).first(),
    DeleteVenue: this.page.locator('//a[normalize-space()="Delete Venue"]'),
    DeleteVenueButton: this.page.locator('//button[normalize-space()="Delete Venue"]'),
    homeIcon: this.page.getByTestId('vms__main-navbar_link_26861'),
  };
  async clickOpportunitiesNavButton() {
    await this.page.waitForLoadState('domcontentloaded');
    await this.locators.organizationNavbarLink.waitFor({ state: 'visible' });
    await this.locators.opportunityButton.click();
  }
  async clickOpportunityLink() {
    await this.locators.selectOpportunity.click();
  }
  async clickOpportunityVenuesAndLocation() {
    await this.locators.settingsTab.waitFor({ state: 'visible' });
    await this.locators.settingsTab.click();
    await expect(this.locators.opportunityVenuesAndLocationButton).toBeVisible();
    await this.locators.opportunityVenuesAndLocationButton.click();
  }
  async clickCreateNewVenueButton() {
    await this.page.waitForLoadState('load');
    await this.page.waitForLoadState('domcontentloaded');
    await expect(this.locators.createNewVenueButton).toBeVisible();
    await this.locators.createNewVenueButton.click();
    await expect(this.locators.addNewVenueButton).toBeVisible();
    await this.locators.addNewVenueButton.click();
  }
  async generateRandomVenue(length: number): Promise<string> {
    let result = '';
    const alpha = 'abcdefghijklmnopqrstuvwxyz';
    for (let i = 0; i < length; i++) {
      result += alpha.charAt(Math.floor(Math.random() * alpha.length));
    }
    return result;
  }
  async fillInVenueDetailsInput(): Promise<{
    venueTitle: string;
    venueNickName: string;
    venueDescription: string;
  }> {
    await expect(this.locators.venueTitle).toBeVisible();
    await expect(this.locators.venueTitle).toBeEmpty();
    await this.locators.venueTitle.click();
    const randomVenueTitle = await this.generateRandomVenue(5);
    await this.locators.venueTitle.fill(randomVenueTitle);
    await expect(this.locators.venueNickName).toBeVisible();
    await expect(this.locators.venueNickName).toBeEmpty();
    await this.locators.venueNickName.click();
    const randomVenueNickName = await this.generateRandomVenue(5);
    await this.locators.venueNickName.fill(randomVenueNickName);
    await expect(this.locators.venueDescription).toBeVisible();
    await expect(this.locators.venueDescription).toBeEmpty();
    await this.locators.venueDescription.click();
    const randomVenueDescription = await this.generateRandomVenue(5);
    await this.locators.venueDescription.fill(randomVenueDescription);
    await expect(this.locators.venueModalSaveButton).toBeVisible();
    await this.locators.venueModalSaveButton.click();
    return {
      venueTitle: randomVenueTitle,
      venueNickName: randomVenueNickName,
      venueDescription: randomVenueDescription,
    };
  }
  async clickVenueSidePanel() {
    await expect(this.locators.venueDetailsSidePanel).toBeVisible();
    await this.locators.venueDetailsSidePanel.click();
  }
  async clickAddLocation() {
    await expect(this.locators.addLocation).toBeVisible();
    await this.locators.addLocation.click();
  }
  async fillInLocationDetailsInput(): Promise<{
    locationTitle: string;
    locationNickName: string;
    locationDescription: string;
    anotherLocationTitle: string;
    anotherLocationNickName: string;
    anotherLocationDescription: string;
  }> {
    await expect(this.locators.locationTitle).toBeVisible();
    await expect(this.locators.locationTitle).toBeEmpty();
    await this.locators.locationTitle.click();
    const randomLocationTitle = await this.generateRandomVenue(5);
    await this.locators.locationTitle.fill(randomLocationTitle);
    await expect(this.locators.locationNickname).toBeVisible();
    await expect(this.locators.locationNickname).toBeEmpty();
    await this.locators.locationNickname.click();
    const randomLocationNickName = await this.generateRandomVenue(4);
    await this.locators.locationNickname.fill(randomLocationNickName);
    await expect(this.locators.locationDescription).toBeVisible();
    await expect(this.locators.locationDescription).toBeEmpty();
    await this.locators.locationDescription.click();
    const randomLocationDescription = await this.generateRandomVenue(5);
    await this.locators.locationDescription.fill(randomLocationDescription);
    await expect(this.locators.anotherLocationButton).toBeVisible();
    await this.locators.anotherLocationButton.click();
    await expect(this.locators.anotherLocationTitle).toBeVisible();
    await expect(this.locators.anotherLocationTitle).toBeEmpty();
    await this.locators.anotherLocationTitle.click();
    const anotherRandomLocationTitle = await this.generateRandomVenue(5);
    await this.locators.anotherLocationTitle.fill(anotherRandomLocationTitle);
    await expect(this.locators.anotherLocationNickName).toBeVisible();
    await expect(this.locators.anotherLocationNickName).toBeEmpty();
    await this.locators.anotherLocationNickName.click();
    const anotherRandomLocationNickName = await this.generateRandomVenue(4);
    await this.locators.anotherLocationNickName.fill(anotherRandomLocationNickName);
    await expect(this.locators.anotherLocationDescription).toBeVisible();
    await expect(this.locators.anotherLocationDescription).toBeEmpty();
    await this.locators.anotherLocationDescription.click();
    const anotherRandomLocationDescription = await this.generateRandomVenue(5);
    await this.locators.anotherLocationDescription.fill(anotherRandomLocationDescription);
    await expect(this.locators.locationModalSaveButton).toBeVisible();
    await this.locators.locationModalSaveButton.click();
    return {
      locationTitle: randomLocationTitle,
      locationNickName: randomLocationNickName,
      locationDescription: randomLocationDescription,
      anotherLocationTitle: anotherRandomLocationTitle,
      anotherLocationNickName: anotherRandomLocationDescription,
      anotherLocationDescription: anotherRandomLocationDescription,
    };
  }
  async clickDeleteVenueAndConfirm() {
    await expect(this.locators.acitonsDropdown).toBeVisible();
    await this.locators.acitonsDropdown.click();
    await expect(this.locators.DeleteVenue).toBeVisible();
    await this.locators.DeleteVenue.click();
    await expect(this.locators.DeleteVenueButton).toBeVisible();
    await this.locators.DeleteVenueButton.click();
  }
}
