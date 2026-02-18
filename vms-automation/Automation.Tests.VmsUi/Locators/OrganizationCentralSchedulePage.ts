import { Locator, Page } from '@playwright/test';

export class OrganizationCentralScheduleComponent {
  constructor(private page: Page) {}

  locators = {
    centralScheduleTabButton: this.page.getByRole('link', { name: 'Central Schedule' }),
    centralScheduleNavbarLink: this.page
      .locator('li.breadcrumb-item')
      .getByRole('link', { name: 'Central Schedule', exact: true }),

    // Calendar (scoped to the "Shortage Calendar" card)
    shortageCalendar: this.page.locator('div[react-component="shortageCalendar"]'),
    calendarMonthLabel: this.page
      .locator('div[react-component="shortageCalendar"]')
      .locator('.MuiPickersCalendarHeader-label'),
    prevMonthIcon: this.page.getByRole('button', { name: 'Previous month' }),
    nextMonthIcon: this.page.getByRole('button', { name: 'Next month' }),
    calendarDayButtons: this.page.locator(
      'div[react-component="shortageCalendar"] button.MuiPickersDay-root'
    ),
    getDateButton: (timestamp: number) =>
      this.page.locator(
        `div[react-component="shortageCalendar"] button[data-timestamp="${timestamp}"]`
      ),
    overviewDonutRoot: this.page.locator('div[react-component="shortageDoughnut"]'),
    overviewDonutCanvas: this.page.locator('div[react-component="shortageDoughnut"] canvas'),
    calendarTooltip: this.page.locator('[role="tooltip"]'),
    scheduleSearchInput: this.page.getByPlaceholder('Search Schedule'),
    scheduledVolunteerNameLink: this.page
      .locator('div.li-icon-container')
      .locator('a[ng-click="openModalWindow(item, col)"]')
      .first(),
    eventManagerRow: this.page
      .locator(
        'tbody tr:has(td[data-title*="Scheduled Roles"] a.pre-text-hover:has-text("Event Manager"))'
      )
      .first(),
    volunteerScheduleTabLink: this.page.getByTestId('vms__shift-popup_link_3423'),
    volunteerProfileTitle: this.page.locator('div.col-md-11 h2.ng-binding'),
  };

  private async tsForLocalMidnight(year: number, month0: number, day: number): Promise<number> {
    return await this.page.evaluate(({ y, m, d }) => new Date(y, m, d).getTime(), {
      y: year,
      m: month0, // 0-based month
      d: day,
    });
  }
  private async dateButton(year: number, month0: number, day: number): Promise<Locator> {
    const ts = await this.tsForLocalMidnight(year, month0, day);
    return this.page.locator(`button[data-timestamp="${ts}"]`);
  }

  async navigateToCentralScheduleTab() {
    await this.page.waitForLoadState('domcontentloaded');
    await this.locators.centralScheduleTabButton.waitFor({ state: 'visible' });
    await this.locators.centralScheduleTabButton.click();
  }

  async moveToRequiredDateInCalendar() {
    const targetHeader = 'February 2026';
    await this.locators.shortageCalendar.waitFor({ state: 'visible' });
    await this.locators.calendarMonthLabel.waitFor({ state: 'visible' });

    for (let i = 0; i < 24; i++) {
      const label = (await this.locators.calendarMonthLabel.textContent())?.trim() ?? '';
      if (label.includes(targetHeader)) {
        console.log(`✅ Reached target month: ${label}`);
        break;
      }
      await this.locators.nextMonthIcon.click();
      await this.locators.calendarMonthLabel.waitFor({ state: 'visible' });
    }
  }

  async clickDesiredDate(year: number, month0: number, day: number) {
    const timestamp = await this.page.evaluate(({ y, m, d }) => new Date(y, m, d).getTime(), {
      y: year,
      m: month0,
      d: day,
    });

    const dayButton = this.locators.getDateButton(timestamp);
    await dayButton.waitFor({ state: 'visible' });
    await dayButton.click();
    await this.locators.overviewDonutRoot.waitFor({ state: 'visible' });
  }

  // Move mouse over a donut slice by angle (degrees) at an inner radius
  private async hoverDonutAtAngle(canvas: Locator, angleDeg: number, radiusFactor = 0.65) {
    const box = await canvas.boundingBox(); // get canvas position/size; required to compute coordinates
    if (!box) throw new Error('Doughnut canvas not visible');

    const cx = box.x + box.width / 2;
    const cy = box.y + box.height / 2;
    const r = (Math.min(box.width, box.height) / 2) * radiusFactor; // pick a radius inside the ring
    const rad = (angleDeg * Math.PI) / 180;

    await this.page.mouse.move(
      // hover the slice at (cx, cy) + r·(cosθ, sinθ)
      cx + r * Math.cos(rad),
      cy + r * Math.sin(rad)
    );
  }

  async hoverDonutSlice(angleDeg: number, radiusFactor = 0.65) {
    //Hover a slice
    const canvas = this.locators.overviewDonutCanvas;
    await canvas.waitFor({ state: 'visible' });
    await this.hoverDonutAtAngle(canvas, angleDeg, radiusFactor);
  }

  async hoverOverRequiredDateInCalendar() {
    const btn = await this.dateButton(2026, 1, 5);
    await btn.hover();
  }

  async searchVolunteer() {
    await this.locators.scheduleSearchInput.click();
    await this.locators.scheduleSearchInput.fill('Event');
  }

  async openAnyScheduledVolunteerProfile() {
    await this.locators.scheduledVolunteerNameLink.waitFor({ state: 'visible' });
    await this.locators.scheduledVolunteerNameLink.click();
  }
}
