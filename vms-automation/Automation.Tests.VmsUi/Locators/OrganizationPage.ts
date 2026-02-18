import { Page } from '@playwright/test';

export class OrganizationComponent {
  constructor(private page: Page) {}

  locators = {
    myOrganizationTile: this.page.locator(
      '[ng-click="clickedMyOrganizationTile(mainDashboard.myOrganizations)"]'
    ),
    searchInput: this.page.locator('input.searchPP[ng-model="search"]'),
    myOrganizationCard: this.page.locator('[data-cy="organization_card"]'),
    myOrganizationNav: this.page.getByTestId('vms__main-navbar_link_1909'),
    organizationNavbarLink: this.page.getByTestId('vms__main-navbar_link_26861'),
    switchOrganizationLink: this.page.getByRole('button', { name: 'Switch Organization (2)' }),
    selectOrganizationLink: this.page.locator('p[aria-label="TestBench UI Automation 01"]'),
    homeIcon: this.page.getByTestId('vms__main-navbar_link_26861'),
  };
  async navigatetoMyorganization() {
    await this.locators.organizationNavbarLink.waitFor({ state: 'visible' });
  }
  async myOrganizationSearch() {
    await this.locators.myOrganizationNav.click();
    await this.locators.searchInput.fill('TestBench UI Automation 01');
  }
  async myOrganizationOpen() {
    await this.locators.myOrganizationNav.click();
    await this.locators.myOrganizationCard.nth(0).click();
  }
  async clickSwitchOrganizationLink() {
    await this.locators.switchOrganizationLink.click();
  }
  async selectOrganization() {
    await this.locators.selectOrganizationLink.waitFor({ state: 'visible' });
    await this.locators.selectOrganizationLink.click();
    await this.locators.homeIcon.waitFor({ state: 'visible' });
  }
}
