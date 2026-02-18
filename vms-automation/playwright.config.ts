import { defineConfig } from '@playwright/test';
import * as dotenv from 'dotenv';
dotenv.config();

export default defineConfig({
  testDir: './Automation.Tests.VmsUi/Sanity',
  //globalSetup: require.resolve('./Automation.Tests.VmsUi/apiTests/global-setup.ts'),
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  //workers: 1,
  reporter: [
    ['html', { outputFolder: 'playwright-report', open: 'on-failure' }],
    ['json', { outputFile: 'playwright-report/results.json' }],
  ],
  timeout: 230000,
  expect: {
    timeout: 100000,
    toHaveScreenshot: {
      animations: 'disabled',
      maxDiffPixelRatio: process.env.CI ? 0.06 : 0.02,
    },
  },
  use: {
    //storageState: 'storage/admin.json',
    baseURL: process.env.ADMIN_URL,
    headless: true,
    screenshot: 'only-on-failure',
    actionTimeout: 100000,
    navigationTimeout: 100000,
  },
  projects: [
    {
      name: 'job:1',
      testMatch: [
        'Automation.Tests.VmsUi/Sanity/Availability/AvailabilityTest.spec.ts',
        'Automation.Tests.VmsUi/Sanity/ForgotPassword/ForgotPasswordTest.spec.ts',
        'Automation.Tests.VmsUi/Sanity/Hours/HoursTest.spec.ts',
        'Automation.Tests.VmsUi/Sanity/LogIn/LogInTest.spec.ts',
        'Automation.Tests.VmsUi/Sanity/LogOut/LogOutTest.spec.ts',
        'Automation.Tests.VmsUi/Sanity/Shifts/VolunteerShiftsTest.spec.ts',
      ],
      workers: 1,
      fullyParallel: false,
    },
    {
      name: 'job:2',
      testMatch: [
        'Automation.Tests.VmsUi/Sanity/Opportunity/OpportunityEmailCommunicationsPageTest.spec.ts',
        'Automation.Tests.VmsUi/Sanity/Opportunity/OpportunityGroupTest.spec.ts',
        'Automation.Tests.VmsUi/Sanity/Opportunity/OpportunityQualificationsTest.spec.ts',
        'Automation.Tests.VmsUi/Sanity/Opportunity/OpportunityRecruitmentPageTest.spec.ts',
        'Automation.Tests.VmsUi/Sanity/Opportunity/OpportunityRecurringShiftsTest.spec.ts',
        'Automation.Tests.VmsUi/Sanity/Opportunity/OpportunityRolesTest.spec.ts',
        'Automation.Tests.VmsUi/Sanity/Opportunity/OpportunityScheduleTabTest.spec.ts',
        'Automation.Tests.VmsUi/Sanity/Opportunity/OpportunitySignupPageTest.spec.ts',
        'Automation.Tests.VmsUi/Sanity/Opportunity/OpportunityTagsTabTest.spec.ts',
        'Automation.Tests.VmsUi/Sanity/Opportunity/OpportunityTest.spec.ts',
        'Automation.Tests.VmsUi/Sanity/Opportunity/OpportunityVenuesLocationsTabTest.spec.ts',
        'Automation.Tests.VmsUi/Sanity/Opportunity/OpportunityVolunteersTabTest.spec.ts',
        'Automation.Tests.VmsUi/Sanity/Opportunity/SearchOpportunityTest.spec.ts',
        'Automation.Tests.VmsUi/Sanity/Opportunity/OpportunityGeneralControlsPageTest.spec.ts',
        'Automation.Tests.VmsUi/Sanity/Opportunity/OpportunitySchedulingDefaultsControlPageTest.spec.ts',
      ],
      workers: 1,
      fullyParallel: false,
    },
    {
      name: 'job:3',
      testMatch: [
        'Automation.Tests.VmsUi/Sanity/Organization/OrganizationCentralSchedulePageTest.spec.ts',
        'Automation.Tests.VmsUi/Sanity/Organization/OrganizationEmailCommunicationPageTest.spec.ts',
        'Automation.Tests.VmsUi/Sanity/Organization/OrganizationImportsTabTest.spec.ts',
        'Automation.Tests.VmsUi/Sanity/Organization/OrganizationManagerGeneralSettingsTest.spec.ts',
        'Automation.Tests.VmsUi/Sanity/Organization/OrganizationNotificationsPageTest.spec.ts',
        'Automation.Tests.VmsUi/Sanity/Organization/OrganizationOpportunityPageTest.spec.ts',
        'Automation.Tests.VmsUi/Sanity/Organization/OrganizationQualificationTabTest.spec.ts',
        'Automation.Tests.VmsUi/Sanity/Organization/OrganizationRecruitmentPageTest.spec.ts',
        'Automation.Tests.VmsUi/Sanity/Organization/OrganizationReportsTabTest.spec.ts',
        'Automation.Tests.VmsUi/Sanity/Organization/OrganizationTagsTabTest.spec.ts',
        'Automation.Tests.VmsUi/Sanity/Organization/OrganizationTest.spec.ts',
        'Automation.Tests.VmsUi/Sanity/Organization/OrganizationVolunteerProfileTest.spec.ts',
        'Automation.Tests.VmsUi/Sanity/Organization/OrganizationSignupTest.spec.ts',
        'Automation.Tests.VmsUi/Sanity/Organization/OrganizationLanguagesPageTest.spec.ts',
      ],
      workers: 1,
      fullyParallel: false,
    },
  ],
});
