import { Page } from '@playwright/test';
import path from 'path';

export class OpportunityTagsComponent {
  constructor(private page: Page) {}

  locators = {
    opportunityButton: this.page.getByRole('link', { name: 'Opportunities' }),
    opportunityLink: this.page.getByTestId('vms__main-navbar_link_29814'),
    selectOpportunity: this.page
      .locator('[data-testid^="vms__organization-event_table_"] tbody tr')
      .first()
      .locator('a[data-testid^="vms__organization-event_link_"]'),
    showFiltersButton: this.page.getByTestId('vms__organization-event_button_1662'),
    opportuntiyDetailsButton: this.page
      .locator(
        "//div[@ng-if='$index >= MyEventsPaginationCtrl.paginationIndex && $index < MyEventsPaginationCtrl.paginationIndex + MyEventsPaginationCtrl.paginationSize']"
      )
      .first(),
    opportunityPeoplesTab: this.page.getByRole('button', { name: /^people$/i }),
    TagsIcon: this.page.getByRole('link', { name: 'Tags', exact: true }),
    tagsPageHeading: this.page.getByRole('heading', {
      name: 'Tags',
    }),
    addCategoryButton: this.page.getByTestId('vms__tags_button_1644'),
    addNewCategoryButton: this.page.getByTestId('vms__organization-staff-dynamic-list_link_10030'),
    importFromCsvButton: this.page.getByTestId('vms__organization-staff-dynamic-list_link_10529'),
    csvFileInputField: this.page.locator(
      'input[type="file"][name="volunteerImport"][accept=".csv"]'
    ),
    uploadButton: this.page.getByTestId('vms__import-category-tag-modal_button_2744'),
    secondCategoryLinkInTable: this.page.locator(
      'table[data-testid^="vms__tags_table_"] tbody > tr:nth-of-type(2) td:first-of-type a[ng-click*="editTag"]'
    ),
    actionsButton: this.page.getByTestId('vms__tags_button_11501'),
    deleteTagButton: this.page.getByTestId('vms__tags_link_13714'),
    deleteLabel: this.page.getByTestId('vms__delete-tag_input_1225'),
    deleteButton: this.page.getByTestId('vms__delete-tag_button_1601'),
    exportToCSVButton: this.page.getByTestId('vms__tags_button_950'),
    categoryNameLabel: this.page.getByTestId('vms__tag_action_input_1322'),
    tagNameLabel: this.page.getByTestId('vms__tag_action_input_11443'),
    categorySaveButton: this.page.getByTestId('vms__tag_action_button_15184'),
    editCategoryButton: this.page.getByTestId('vms__tags_link_12471'),
    addAnotherTagButton: this.page.getByTestId('vms__tag_action_button_14224'),
    tagName: this.page.getByTestId('vms__tag_action_input_12042').nth(1),
    secondRowSecondCol: this.page
      .locator('table[data-testid^="vms__tags_table_"] tbody tr')
      .nth(1)
      .locator('td')
      .nth(2),
    searchField: this.page.getByPlaceholder('Search Categories'),
    filterText: this.page.getByText('Category list is currently filtered'),
    resetFilter: this.page.locator('i[uib-tooltip="Clear all Filters"]').first(),
  };

  async clickOpportunitiesNavButton() {
    await this.locators.opportunityButton.waitFor({ state: 'visible' });
    await this.locators.opportunityButton.click();
  }
  async clickOpportunityLink() {
    await this.page.waitForLoadState('domcontentloaded');
    await this.locators.selectOpportunity.waitFor({ state: 'visible' });
    await this.locators.selectOpportunity.click();
  }
  async clickTagsIcon() {
    await this.locators.opportunityPeoplesTab.click();
    await this.locators.TagsIcon.click();
  }
  async clickImportFromCSVButton() {
    await this.locators.addCategoryButton.click();
    await this.locators.importFromCsvButton.click();
  }
  async uploadCSVFile() {
    const filePath = path.resolve('Automation.Tests.VmsUi/Sanity/Assets/Tag_Category.csv');
    await this.locators.csvFileInputField.setInputFiles(filePath);
  }

  async clickUploadButton() {
    await this.locators.uploadButton.click();
    await this.locators.secondCategoryLinkInTable.waitFor({ state: 'visible' });
  }

  async deleteTag() {
    await this.locators.secondCategoryLinkInTable.hover();
    await this.locators.actionsButton.waitFor({ state: 'visible' });
    await this.locators.actionsButton.click();
    await this.locators.deleteTagButton.click();
    await this.locators.deleteLabel.waitFor({ state: 'visible' });
    await this.locators.deleteLabel.fill('Delete');
    await this.locators.deleteButton.click();
    await this.page.waitForLoadState('load');
  }

  async exportTagsToCSV(): Promise<{
    fileName: string;
  }> {
    const [download] = await Promise.all([
      this.page.waitForEvent('download'),
      this.locators.exportToCSVButton.click(),
    ]);

    const suggestedFilename = download.suggestedFilename();
    return {
      fileName: suggestedFilename?.trim() || '',
    };
  }

  async openAddNewCategoryModal() {
    await this.locators.addCategoryButton.click();
    await this.locators.addNewCategoryButton.click();
    await this.page.waitForLoadState('load');
  }

  async addNewCategory() {
    await this.locators.categoryNameLabel.click();
    await this.locators.categoryNameLabel.fill('Test Category');
    await this.locators.tagNameLabel.click();
    await this.locators.tagNameLabel.fill('Test Tag');
    await this.locators.categorySaveButton.click();
  }

  async editNewAddedCategory() {
    await this.locators.secondCategoryLinkInTable.hover();
    await this.locators.actionsButton.waitFor({ state: 'visible' });
    await this.locators.actionsButton.click();
    await this.locators.editCategoryButton.click();
  }

  async editCategoryTag() {
    await this.locators.addAnotherTagButton.click();
    await this.locators.tagName.click();
    await this.locators.tagName.fill('Test2 Tag');
    await this.locators.categorySaveButton.click();
  }

  async searchTag() {
    await this.locators.searchField.click();
    await this.locators.searchField.fill('test');
  }
  async resetSearchResults() {
    await this.locators.resetFilter.click();
  }
}
