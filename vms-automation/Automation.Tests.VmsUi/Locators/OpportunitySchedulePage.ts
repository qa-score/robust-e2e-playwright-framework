import { Page, expect } from '@playwright/test';

export class OpportunitySchedulePage {
  constructor(private page: Page) {}

  locators = {
    organizationNavbarLink: this.page.getByTestId('vms__main-navbar_link_26861'),
    opportunityButton: this.page.getByRole('link', { name: /^opportunities$/i }),
    opportunityLink: this.page.getByTestId('vms__main-navbar_link_29814'),
    selectOpportunity: this.page
      .locator('[data-testid^="vms__organization-event_table_"] tbody tr')
      .first()
      .locator('a[data-testid^="vms__organization-event_link_"]'),
    opportunityNavbarLink: this.page.getByTestId('vms__main-navbar_link_33394'),
    opportunityScheduleButton: this.page.getByRole('link', { name: /^schedule$/i }),
    opportunityScheduleLink: this.page.getByTestId('vms__main-navbar_link_36055'),
    createShiftsButton: this.page.getByTestId('vms__event-master-schedule-view_button_11135'),
    rolesModal: this.page.locator('(//div[@search="search.eventRoleName"])[1]'),
    addRolesToShift: this.page.getByTestId('vms__shift-popup_button_9466'),
    selectRole: this.page.getByTestId('vms__add-shift-role-popup_input_4238'),

    addRoleModalButton: this.page.getByTestId('vms__add-shift-role-popup_button_4968').first(),
    shiftDateselect: this.page.getByTestId('vms__shift-popup_button_17827'),
    shiftVenue: this.page.getByTestId('vms__shift-popup_button_22729'),
    shiftTitle: this.page.getByTestId('vms__shift-popup_input_28283'),
    venueTitle: this.page.getByTestId('vms__venue-location-popup_input_1964'),
    venueNickName: this.page.getByTestId('vms__venue-location-popup_input_2694'),
    venueDescription: this.page.locator('#venueDescription'),
    venueSaveButton: this.page.getByTestId('vms__venue-location-popup_button_12910'),
    shiftLocation: this.page.getByTestId('vms__venue-location-popup_button_12189'),
    locationTitle: this.page.getByTestId('vms__venue-location-popup_input_8575'),
    locationNickName: this.page.getByTestId('vms__venue-location-popup_input_9351'),
    locationDescription: this.page.locator('#locationDescription'),
    addVolunteerRoster: this.page.getByTestId('vms__shift-popup_link_3423'),
    rosterModeButton: this.page.getByTestId('vms__shift-popup_button_57537'),
    rosterShowAllVolunteersButton: this.page
      .getByTestId('vms__shift-role-staff-list_input_8235')
      .first(),
    areAvailableVolunteers: this.page.getByTestId('vms__shift-role-staff-list_input_8882'),

    hideVolunteersButton: this.page.getByTestId('vms__shift-role-staff-list_input_10734'),
    rosterAddVolunteerName: this.page
      .locator('div.modal-content')
      .filter({ has: this.page.getByRole('heading', { name: 'Roster Mode™' }) })
      .locator('input[data-testid="vms__shift-role-staff-list_input_15674"]')
      .first(),
    volunteerDetailsModal: this.page.getByTestId('vms__user-profile-modal_button_126662'),
    roasterOkButton: this.page.getByTestId('vms__group-splitter-popup_button_1327'),
    rosterAddToShiftButton: this.page.getByTestId('vms__roster-popup_button_1315'),
    warningOkButton: this.page.getByTestId('vms__group-splitter-popup_button_1327'),
    rosterBaseWarningPopUpOkButton: this.page.getByTestId(
      'vms__overscheduling-warning-popup_button_2388'
    ),
    doneShiftButton: this.page.getByTestId('vms__shift-popup_button_91455'),
    selectAllShiftsDropdown: this.page.getByTestId('vms__event-schedule-list-view_input_12102'),
    selectAllShiftsButton: this.page.getByTestId('vms__event-schedule-list-view_input_12993'),
    actionsShifts: this.page.getByTestId('vms__take-action-by-shifts_button_364'),
    actionsDeleteShifts: this.page.getByTestId('vms__take-action-by-shifts_link_9848'),
    deleteTextInput: this.page.getByTestId('vms__delete-shift-popup_input_865'),
    numberOfShifts: this.page.locator('span.h2[style="color: #EE4A5D;"]'),
    inputDeleteNoOfShifts: this.page.getByTestId('vms__delete-shift-popup_input_1180'),
    deleteShiftsButton: this.page.getByTestId('vms__delete-shift-popup_button_1634'),
    sendActionShifts: this.page.getByTestId('vms__take-action-by-shifts_link_1184'),
    sendScheduleConfirmationRequestShifts: this.page.getByTestId(
      'vms__take-action-by-shifts_link_1752'
    ),
    continueButton: this.page.getByTestId('vms__base-warning-popup_button_1190'),
    closeModal: this.page.getByTestId('vms__SendMessagePopupView_button_96'),
    warningOk: this.page.getByTestId('vms__base-warning-popup_button_1190'),
    sendNowButton: this.page.getByTestId('vms__SendMessagePopupView_button_23600'),
    actionsButton: this.page.getByTestId('vms__shift-popup_button_88090'),
    copyShiftsButton: this.page.getByTestId('vms__shift-popup_link_90773'),
    recurringFrequencyButton: this.page.getByTestId('vms__shift-popup_link_91438'),
    seriesToggleButton: this.page.getByTestId('linked-series-switch'),
    recurringShiftCreateButton: this.page.locator("//button[normalize-space(text())='Create']"),
    recurringShiftNextButton: this.page.locator("//button[normalize-space(text())='Next']"),

    chooseOptionLabel: this.page.locator(
      "//div[contains(@class, 'MuiSelect-select') and normalize-space(text())='Choose an option...']"
    ),

    choosingSeriesSetup: this.page.locator(
      "(//li[contains(@class, 'MuiMenuItem-root') and not(.//div[contains(text(), '+ New Series')])])[1]"
    ),

    seriesCreateButton: this.page.locator("//button[normalize-space(text())='Create']"),
    refreshButton: this.page.locator('[data-testid="vms__event-schedule-list-view_button_830"]'),
    totalShiftCount: this.page.locator('input.base-NumberInput-input[aria-valuenow="5"]'),

    totalOccuranceCount: this.page.locator(
      'div.filter-header-item:has-text("Total Shifts:") span.font-bold.white-c.ng-binding'
    ),
    showFiltersButton: this.page.getByTestId('vms__organization-event_button_1662'),
    homeIcon: this.page.getByTestId('vms__main-navbar_link_26861'),
    shiftsText: this.page.getByText(/Creating\s+\d+\s+Shifts/),
  };
  async clickOpportunitiesNavButton() {
    await this.page.waitForLoadState('domcontentloaded');
    await this.locators.opportunityButton.waitFor({ state: 'visible' });
    await this.locators.opportunityButton.click();
    await this.locators.showFiltersButton.waitFor({ state: 'visible' });
  }
  async clickOpportunityLink() {
    await this.locators.selectOpportunity.click();
  }
  private getFutureDate(daysToAdd: number): string {
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + daysToAdd);
    return futureDate.getDate().toString();
  }
  async clickOpportunityScheduleButton() {
    await expect(this.locators.opportunityScheduleButton).toBeVisible();
    await this.locators.opportunityScheduleButton.click();
  }
  async generateRandomVenue(length: number): Promise<string> {
    let result = '';
    const alpha = 'abcdefghijklmnopqrstuvwxyz';
    for (let i = 0; i < length; i++) {
      result += alpha.charAt(Math.floor(Math.random() * alpha.length));
    }
    return result;
  }
  async createShift1(): Promise<{
    shiftHeading: string;
    venueTitle: string;
    locationTitle: string;
  }> {
    await expect(this.locators.createShiftsButton).toBeVisible();
    await this.locators.createShiftsButton.click();

    await expect(this.locators.addRolesToShift).toBeVisible();
    await expect(this.locators.addRolesToShift).toBeEnabled();

    await expect
      .poll(
        async () => {
          try {
            await this.locators.addRolesToShift.click({ force: true });
            return await this.locators.selectRole.nth(1).isVisible();
          } catch {
            return false;
          }
        },
        { timeout: 60000, intervals: [5000] }
      )
      .toBeTruthy();

    await this.locators.selectRole.nth(1).click();

    await expect(this.locators.addRoleModalButton).toBeVisible();
    await this.locators.addRoleModalButton.click();
    await this.page.waitForLoadState('load');

    await expect(this.locators.shiftDateselect).toBeVisible();
    await this.locators.shiftDateselect.click();

    const SetDate = this.getFutureDate(1);
    if (SetDate.length === 1) {
      await this.page.locator(`(//span[normalize-space()='0${SetDate}'])[1]`).click();
    } else {
      await this.page.locator(`(//span[normalize-space()='${SetDate}'])[1]`).click();
    }
    await expect(this.locators.shiftVenue).toBeVisible();
    await this.locators.shiftVenue.click();

    const venueTitleRandom = await this.generateRandomVenue(8);
    await expect(this.locators.venueTitle).toBeVisible();
    await this.locators.venueTitle.clear();
    await expect(this.locators.venueTitle).toBeEmpty();
    await this.locators.venueTitle.click();
    await this.locators.venueTitle.fill(venueTitleRandom);

    await expect(this.locators.venueNickName).toBeVisible();
    await this.locators.venueNickName.clear();
    await expect(this.locators.venueNickName).toBeEmpty();
    await this.locators.venueNickName.click();
    const venueNickNameRandom = await this.generateRandomVenue(8);
    await this.locators.venueNickName.fill(venueNickNameRandom);

    await expect(this.locators.venueDescription).toBeVisible();
    await this.locators.venueDescription.clear();
    await expect(this.locators.venueDescription).toBeEmpty();
    await this.locators.venueDescription.click();
    const venueDescriptionRandom = await this.generateRandomVenue(8);
    await this.locators.venueDescription.fill(venueDescriptionRandom);
    await expect(this.locators.shiftLocation).toBeVisible();
    await this.locators.shiftLocation.click();

    const locaitonTitleRandom = await this.generateRandomVenue(8);
    await expect(this.locators.locationTitle).toBeVisible();
    await this.locators.locationTitle.clear();
    await expect(this.locators.locationTitle).toBeEmpty();
    await this.locators.locationTitle.click();
    await this.locators.locationTitle.fill(locaitonTitleRandom);

    await expect(this.locators.locationNickName).toBeVisible();
    await this.locators.locationNickName.clear();
    await expect(this.locators.locationNickName).toBeEmpty();
    await this.locators.locationNickName.click();
    const locationNicknameRandom = await this.generateRandomVenue(8);
    await this.locators.locationNickName.fill(locationNicknameRandom);

    await expect(this.locators.locationDescription).toBeVisible();
    await this.locators.locationDescription.clear();
    await expect(this.locators.locationDescription).toBeEmpty();
    await this.locators.locationDescription.click();
    const locationDescriptionRandom = await this.generateRandomVenue(8);
    await this.locators.locationDescription.fill(locationDescriptionRandom);

    await expect(this.locators.venueSaveButton).toBeVisible();
    await this.locators.venueSaveButton.click();
    const shiftTitlestring = await this.generateRandomVenue(8);
    await expect(this.locators.shiftTitle).toBeVisible();
    await this.locators.shiftTitle.clear();
    await expect(this.locators.shiftTitle).toBeEmpty();
    await this.locators.shiftTitle.click();
    await this.locators.shiftTitle.fill(shiftTitlestring);

    await this.locators.doneShiftButton.click();

    return {
      shiftHeading: shiftTitlestring,
      venueTitle: venueTitleRandom,
      locationTitle: locaitonTitleRandom,
    };
  }

  async createShift2(): Promise<{ shift2Title: string }> {
    await expect(this.locators.createShiftsButton).toBeVisible();
    await this.locators.createShiftsButton.click();

    await expect(this.locators.addRolesToShift).toBeVisible();
    await expect(this.locators.addRolesToShift).toBeEnabled();

    await expect
      .poll(
        async () => {
          try {
            await this.locators.addRolesToShift.click({ force: true });
            return await this.locators.selectRole.nth(1).isVisible();
          } catch {
            return false;
          }
        },
        { timeout: 60000, intervals: [5000] }
      )
      .toBeTruthy();

    await this.locators.selectRole.nth(1).click();

    await expect(this.locators.addRoleModalButton).toBeVisible();
    await this.locators.addRoleModalButton.click();
    await this.page.waitForLoadState('load');
    await expect(this.locators.shiftDateselect).toBeVisible();
    await this.locators.shiftDateselect.click();

    const SetDate = this.getFutureDate(1);
    const formattedDate = SetDate.length === 1 ? `0${SetDate}` : `${SetDate}`;
    await this.page.locator(`(//span[normalize-space()='${formattedDate}'])[1]`).click();

    const shiftTitlestring = await this.generateRandomVenue(8);
    await expect(this.locators.shiftTitle).toBeVisible();
    await this.locators.shiftTitle.clear();
    await expect(this.locators.shiftTitle).toBeEmpty();
    await this.locators.shiftTitle.fill(shiftTitlestring);

    await expect(this.locators.doneShiftButton).toBeVisible();
    await this.locators.doneShiftButton.click();

    return {
      shift2Title: shiftTitlestring,
    };
  }

  async deleteShifts() {
    await this.page.reload();
    await this.page.waitForLoadState('load');
    await this.page.waitForLoadState('domcontentloaded');
    await expect(this.locators.selectAllShiftsDropdown).toBeVisible();
    await this.locators.selectAllShiftsDropdown.click();
    await expect(this.locators.selectAllShiftsButton).toBeVisible();
    await this.locators.selectAllShiftsButton.click();
    await expect(this.locators.actionsShifts).toBeVisible();
    await this.locators.actionsShifts.click();
    await expect(this.locators.actionsDeleteShifts).toBeVisible();
    await this.locators.actionsDeleteShifts.click();
    await expect(this.locators.deleteTextInput).toBeVisible();
    await expect(this.locators.deleteTextInput).toBeEmpty();
    await this.locators.deleteTextInput.fill('DELETE');
    await expect(this.locators.numberOfShifts).toBeVisible();
    const extractDigits = await this.locators.numberOfShifts;
    const digitsOfShifts = (await extractDigits.textContent()) as string;
    await expect(this.locators.inputDeleteNoOfShifts).toBeVisible();
    await expect(this.locators.inputDeleteNoOfShifts).toBeEmpty();
    await this.locators.inputDeleteNoOfShifts.fill(digitsOfShifts);
    await expect(this.locators.deleteShiftsButton).toBeVisible();
    await expect(this.locators.deleteShiftsButton).toBeEnabled();
    await this.locators.deleteShiftsButton.click();
  }

  async createShiftAddingVolunteers(): Promise<{ shiftAddingVolunteersTitle: string }> {
    await expect(this.locators.createShiftsButton).toBeVisible();
    await this.locators.createShiftsButton.click();

    await expect(this.locators.addRolesToShift).toBeVisible();
    await expect(this.locators.addRolesToShift).toBeEnabled();

    await expect
      .poll(
        async () => {
          try {
            await this.locators.addRolesToShift.click({ force: true });
            return await this.locators.selectRole.nth(2).isVisible();
          } catch {
            return false;
          }
        },
        { timeout: 60000, intervals: [5000] }
      )
      .toBeTruthy();

    await this.locators.selectRole.nth(2).click();

    await expect(this.locators.addRoleModalButton).toBeVisible();
    await this.locators.addRoleModalButton.click();
    await this.page.waitForLoadState('load');
    await expect(this.locators.shiftDateselect).toBeVisible();
    await this.locators.shiftDateselect.click();

    const SetDate = this.getFutureDate(1);
    const formattedDate = SetDate.length === 1 ? `0${SetDate}` : `${SetDate}`;
    await this.page.locator(`(//span[normalize-space()='${formattedDate}'])[1]`).click();

    const shiftTitlestring = await this.generateRandomVenue(8);
    await expect(this.locators.shiftTitle).toBeVisible();
    await this.locators.shiftTitle.clear();
    await expect(this.locators.shiftTitle).toBeEmpty();
    await this.locators.shiftTitle.fill(shiftTitlestring);
    await expect(this.locators.addVolunteerRoster).toBeVisible();
    await this.locators.addVolunteerRoster.click();
    await this.locators.addVolunteerRoster.click();

    await expect(this.locators.rosterModeButton).toBeVisible();
    await this.locators.rosterModeButton.click();

    await this.locators.rosterShowAllVolunteersButton.waitFor({ state: 'visible' });
    await this.locators.rosterShowAllVolunteersButton.click();
    //await this.locators.areAvailableVolunteers.click();
    // await expect(this.locators.hideVolunteersButton).toBeVisible();
    //await this.locators.hideVolunteersButton.click();
    await expect(this.locators.rosterAddVolunteerName).toBeVisible();
    await this.locators.rosterAddVolunteerName.click();
    // await this.locators.roasterOkButton.waitFor({ state: 'visible' });
    // await this.locators.roasterOkButton.click();
    await this.locators.rosterAddToShiftButton.waitFor({ state: 'visible' });
    await this.locators.rosterAddToShiftButton.click();
    // await this.locators.warningOk.waitFor({ state: 'visible' });
    // await this.locators.warningOk.click();

    await this.locators.doneShiftButton.click();

    return {
      shiftAddingVolunteersTitle: shiftTitlestring,
    };
  }

  async sendScheduleConfirmationRequest() {
    await expect(this.locators.createShiftsButton).toBeVisible();
    await this.locators.createShiftsButton.click();

    await expect(this.locators.addRolesToShift).toBeVisible();
    await expect(this.locators.addRolesToShift).toBeEnabled();

    await expect
      .poll(
        async () => {
          try {
            await this.locators.addRolesToShift.click({ force: true });
            return await this.locators.selectRole.nth(1).isVisible();
          } catch {
            return false;
          }
        },
        { timeout: 60000, intervals: [5000] }
      )
      .toBeTruthy();

    await this.locators.selectRole.nth(1).click();

    await expect(this.locators.addRoleModalButton).toBeVisible();
    await this.locators.addRoleModalButton.click();
    await this.page.waitForLoadState('load');

    await expect(this.locators.shiftDateselect).toBeVisible();
    await this.locators.shiftDateselect.click();

    const SetDate = this.getFutureDate(1);
    if (SetDate.length === 1) {
      await this.page.locator(`(//span[normalize-space()='0${SetDate}'])[1]`).click();
    } else {
      await this.page.locator(`(//span[normalize-space()='${SetDate}'])[1]`).click();
    }

    const shiftTitlestring = await this.generateRandomVenue(8);
    await expect(this.locators.shiftTitle).toBeVisible();
    await this.locators.shiftTitle.clear();
    await expect(this.locators.shiftTitle).toBeEmpty();
    await this.locators.shiftTitle.click();
    await this.locators.shiftTitle.fill(shiftTitlestring);

    await this.locators.doneShiftButton.click();

    await this.page.waitForTimeout(10000);
    await expect(this.locators.selectAllShiftsDropdown).toBeVisible();
    await this.locators.selectAllShiftsDropdown.click();

    await expect(this.locators.selectAllShiftsButton).toBeVisible();
    await this.locators.selectAllShiftsButton.click();

    await expect(this.locators.actionsShifts).toBeVisible();
    await this.locators.actionsShifts.click();

    await expect(this.locators.sendActionShifts).toBeVisible();
    await this.locators.sendActionShifts.hover();

    await expect(this.locators.sendScheduleConfirmationRequestShifts).toBeVisible();
    await this.locators.sendScheduleConfirmationRequestShifts.click();
    // await this.locators.continueButton.click();
    // await this.locators.sendNowButton.waitFor({ state: 'visible' });
    // await this.locators.sendNowButton.click();
  }

  async closeSendModal() {
    await this.locators.closeModal.click();
    await this.locators.warningOk.waitFor({ state: 'visible' });
    await this.locators.warningOk.click();
  }

  async createRecurringShift1(): Promise<{
    shiftHeading: string;
    occuranceCount: number;
    shiftCount: string;
  }> {
    await expect(this.locators.createShiftsButton).toBeVisible();
    await this.locators.createShiftsButton.click();

    await expect(this.locators.addRolesToShift).toBeVisible();
    await expect(this.locators.addRolesToShift).toBeEnabled();

    await expect
      .poll(
        async () => {
          try {
            await this.locators.addRolesToShift.click({ force: true });
            return await this.locators.selectRole.nth(2).isVisible();
          } catch {
            return false;
          }
        },
        { timeout: 60000, intervals: [5000] }
      )
      .toBeTruthy();

    await this.locators.selectRole.nth(2).click();

    await expect(this.locators.addRoleModalButton).toBeVisible();
    await this.locators.addRoleModalButton.click();
    await this.page.waitForLoadState('load');

    await expect(this.locators.shiftDateselect).toBeVisible();
    await this.locators.shiftDateselect.click();

    const SetDate = this.getFutureDate(1);
    if (SetDate.length === 1) {
      await this.page.locator(`(//span[normalize-space()='0${SetDate}'])[1]`).click();
    } else {
      await this.page.locator(`(//span[normalize-space()='${SetDate}'])[1]`).click();
    }

    const shiftTitlestring = await this.generateRandomVenue(8);
    await expect(this.locators.shiftTitle).toBeVisible();
    await this.locators.shiftTitle.clear();
    await expect(this.locators.shiftTitle).toBeEmpty();
    await this.locators.shiftTitle.click();
    await this.locators.shiftTitle.fill(shiftTitlestring);

    await expect(this.locators.addVolunteerRoster).toBeVisible();
    await this.locators.addVolunteerRoster.click();

    await expect(this.locators.rosterModeButton).toBeVisible();
    await this.locators.rosterModeButton.click();

    await this.locators.rosterShowAllVolunteersButton.waitFor({ state: 'visible' });
    await this.locators.rosterShowAllVolunteersButton.click();
    // await this.locators.areAvailableVolunteers.click();
    // await expect(this.locators.hideVolunteersButton).toBeVisible();
    // await this.locators.hideVolunteersButton.click();
    await expect
      .poll(
        async () => {
          try {
            await this.locators.rosterAddVolunteerName.click();
            return true;
          } catch {
            return false;
          }
        },
        { timeout: 60000, intervals: [3000] }
      )
      .toBeTruthy();
    // await this.locators.roasterOkButton.waitFor({ state: 'visible' });
    // await this.locators.roasterOkButton.click();
    await this.locators.rosterAddToShiftButton.waitFor({ state: 'visible' });
    await this.locators.rosterAddToShiftButton.click();
    // await this.locators.warningOk.waitFor({ state: 'visible' });
    // await this.locators.warningOk.click();

    await this.page.waitForTimeout(3000);
    await expect(this.locators.actionsButton).toBeVisible();
    await this.locators.actionsButton.click();

    await this.locators.copyShiftsButton.hover();
    await expect(this.locators.recurringFrequencyButton).toBeVisible();
    await this.locators.recurringFrequencyButton.click();

    const inputValueAsString = await this.locators.totalShiftCount.inputValue();
    await expect(this.locators.seriesToggleButton).toBeVisible();
    await this.locators.seriesToggleButton.click();

    await expect(this.locators.recurringShiftCreateButton).toBeVisible();
    await this.locators.recurringShiftCreateButton.click();

    const shiftsValue = await this.locators.totalOccuranceCount.textContent();
    const inputValue = inputValueAsString ?? '';
    const shiftsValueString = shiftsValue ?? '';
    const occuranceCountNumberIntForm = parseInt(inputValue, 10);

    return {
      shiftHeading: shiftTitlestring,
      occuranceCount: occuranceCountNumberIntForm,
      shiftCount: shiftsValueString,
    };
  }

  async createRecurringShift2(): Promise<{
    recurringShift2Title: string;
    occuranceCount2: number;
    shiftCount2: string;
  }> {
    await expect(this.locators.createShiftsButton).toBeVisible();
    await this.locators.createShiftsButton.click();

    await expect(this.locators.addRolesToShift).toBeVisible();
    await expect(this.locators.addRolesToShift).toBeEnabled();

    await expect
      .poll(
        async () => {
          try {
            await this.locators.addRolesToShift.click({ force: true });
            return await this.locators.selectRole.nth(1).isVisible();
          } catch {
            return false;
          }
        },
        { timeout: 60000, intervals: [5000] }
      )
      .toBeTruthy();

    await this.locators.selectRole.nth(1).click();

    await expect(this.locators.addRoleModalButton).toBeVisible();
    await this.locators.addRoleModalButton.click();
    await this.page.waitForLoadState('load');
    await this.locators.shiftDateselect.waitFor({ state: 'visible' });
    await this.locators.shiftDateselect.click();
    const SetDate = this.getFutureDate(1);
    if (SetDate.length === 1) {
      await this.page.locator(`(//span[normalize-space()='0${SetDate}'])[1]`).click();
    } else {
      await this.page.locator(`(//span[normalize-space()='${SetDate}'])[1]`).click();
    }

    const shiftTitlestring = await this.generateRandomVenue(8);
    await this.locators.shiftTitle.waitFor({ state: 'visible' });
    await this.locators.shiftTitle.clear();
    await expect(this.locators.shiftTitle).toBeEmpty();
    await this.locators.shiftTitle.click();
    await this.locators.shiftTitle.fill(shiftTitlestring);

    await this.locators.addVolunteerRoster.waitFor({ state: 'visible' });
    await this.locators.addVolunteerRoster.click();

    await this.locators.rosterModeButton.waitFor({ state: 'visible' });
    await this.locators.rosterModeButton.click();

    await this.locators.rosterShowAllVolunteersButton.waitFor({ state: 'visible' });
    await this.locators.rosterShowAllVolunteersButton.click();
    // await this.locators.areAvailableVolunteers.click();
    // await expect(this.locators.hideVolunteersButton).toBeVisible();
    //await this.locators.hideVolunteersButton.click();
    await expect
      .poll(
        async () => {
          try {
            await this.locators.rosterAddVolunteerName.click();
            return true;
          } catch {
            return false;
          }
        },
        { timeout: 60000, intervals: [3000] }
      )
      .toBeTruthy();
    // await this.locators.roasterOkButton.waitFor({ state: 'visible' });
    // await this.locators.roasterOkButton.click();
    await this.locators.rosterAddToShiftButton.waitFor({ state: 'visible' });
    await this.locators.rosterAddToShiftButton.click();
    await this.locators.warningOk.waitFor({ state: 'visible' });
    await this.locators.warningOk.click();

    await this.locators.actionsButton.waitFor({ state: 'visible' });
    await this.locators.actionsButton.click();

    await this.locators.copyShiftsButton.hover();
    await this.locators.recurringFrequencyButton.waitFor({ state: 'visible' });
    await this.locators.recurringFrequencyButton.click();

    const inputValueAsString = await this.locators.totalShiftCount.inputValue();
    await this.locators.recurringShiftNextButton.waitFor({ state: 'visible' });
    await this.locators.recurringShiftNextButton.click();

    await this.locators.chooseOptionLabel.waitFor({ state: 'visible' });
    await this.locators.chooseOptionLabel.click();

    await this.locators.choosingSeriesSetup.waitFor({ state: 'visible' });
    await this.locators.choosingSeriesSetup.click();

    await this.locators.seriesCreateButton.waitFor({ state: 'visible' });
    await this.locators.seriesCreateButton.click();

    const shiftsValue = await this.locators.totalOccuranceCount.textContent();
    const inputValue = inputValueAsString ?? '';
    const shiftsValueString = shiftsValue ?? '';
    const occuranceCount2IntForm = parseInt(inputValue, 10);

    return {
      recurringShift2Title: shiftTitlestring,
      occuranceCount2: occuranceCount2IntForm,
      shiftCount2: shiftsValueString,
    };
  }
}
