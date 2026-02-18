# VMS UI Automation (Playwright + TypeScript)
End-to-end UI tests for the Bloomerang Volunteer Management System (VMS), written in Playwright + TypeScript, following a Page Object Model (POM) with per-feature test suites and a CI workflow that runs on a 6-hour weekday cadence and posts results to Slack.

# ✨ About the system
This test suite covers both the Admin and Volunteer panels of VMS.   
**Admin panel**: Manage Organizations and everything under them—Opportunities, Recruitment, Roles & Qualifications, Reports, and General Settings. Within Opportunities, admins can create scheduled shifts, manage groups and volunteers, and configure roles/qualifications.   
**Volunteer panel**: Volunteers can view and manage the opportunities they’re part of, update their availability, and track shifts.  

Each panel is accessed via its own route:   
**ADMIN_URL** → https://ui-testing.initlive.com/admin/#/login-admin   
**VOLUNTEER_URL** → https://ui-testing.initlive.com/volunteer/#/login

# ✨ What you get   
	✅ Stable Playwright setup with TypeScript & ESLint   
	🧱 Clear POM structure (Automation.Tests.VmsUi/Locators)   
	🧪 Curated sanity suites (Availability, Opportunity, Organization, Shifts, etc.)   
	🧰 Helpers & small API utilities   
	🧵 GitHub Actions CI with HTML & JSON reports + Slack notifications   
	🛠️ Env-driven config (no secrets in code)   

# ✨ Tech stack
	Playwright (test runner & browser automation)
	TypeScript
	ESLint (with @typescript-eslint + playwright plugins)
	dotenv for environment variables
	GitHub Actions for CI
# ✨ Project structure (high-level)
	Automation.Tests.VmsUi/
	├─ APIsInterface/
	│  ├─ APIInformationObjects.ts
	│  └─ CreateUserAPI.ts
	├─ HelperMethods/
	│  └─ Helper.ts
	├─ Locators/                     # Page Objects (POM)
	│  ├─ AvailabilityPage.ts
	│  ├─ LogInPage.ts
	│  ├─ Organization*.ts           # many org pages
	│  ├─ Opportunity*.ts            # many opportunity pages
	│  └─ ...
	├─ Sanity/                       # Test suites
	│  ├─ Assets/                    # CSVs & images used by tests
	│  ├─ Availability/AvailabilityTest.spec.ts
	│  ├─ ForgotPassword/ForgotPasswordTest.spec.ts
	│  ├─ Hours/HoursTest.spec.ts
	│  ├─ LogIn/LogInTest.spec.ts
	│  ├─ LogOut/LogOutTest.spec.ts
	│  ├─ Opportunity/*.spec.ts
	│  ├─ Organization/*.spec.ts
	│  └─ Shifts/VolunteerShiftsTest.spec.ts
	.eslintrc.js
	envConfig.ts                     # typed env accessor
	playwright.config.ts             # runner configuration
	.github/workflows/vms.yml        # CI workflow (name: VMS Test Automation)
# ✨ Environment variables
Secrets are loaded via dotenv (locally) and GitHub Secrets (CI).   
**envConfig.ts** exposes a typed config object used throughout the project.
| Variable                     | Purpose                                               |
| ---------------------------- | ----------------------------------------------------- |
| `ADMIN_URL`                  | Base URL for admin app (used as Playwright `baseURL`) |
| `VOLUNTEER_URL`              | Base URL for volunteer app (when needed)              |
| `EMAIL`                      | Manager login email                                   |
| `PASSWORD`                   | Manager login password                                |
| `EMAIL_VOLUNTEER`            | Volunteer login/email                                 |
| `VOLUNTEER_PASSWORD`         | Volunteer password                                    |
| `RESET_PASSWORD_EMAIL`       | Account used for reset-password flows                 |
| `READ_ONLY_MANAGER_EMAIL`    | Read-only manager login                               |
| `READ_ONLY_MANAGER_PASSWORD` | Read-only manager password                            |
| `ADMIN_HOME_URL`             | Admin home/landing page URL (post-login)              |
| `API_BASE_URL`               | Base URL for any API helpers                          |

Create a local .env with the values above. CI reads the same names from GitHub Secrets (see workflow).   
# ✨ Install & run locally
1) **Install dependencies**   
npm install

2) **Install Playwright browsers**   
npx playwright install

3) **Run everything with the repo configuration**   
npx playwright test

# ✨ Useful local flags 
1) **Run a specific test file**   
npx playwright test Automation.Tests.VmsUi/Sanity/Organization/OrganizationNotificationsPageTest.spec.ts

2) **Run a specific CI “job” locally (see projects in playwright.config.ts)**   
npx playwright test --project="job:3"

3) **Headed (for debug)**   
npx playwright test --headed

4) **Trace on failures (and open)**   
npx playwright test --trace=on-first-retry
npx playwright show-trace test-results/**/trace.zip

5) **Only tests matching a title pattern**   
npx playwright test -g "Notifications"   # grep

# ✨ Reports
**HTML**: generated under playwright-report/. Auto-opens on failure locally (per config).   
**JSON summary**: playwright-report/results.json (used by CI to post stats).   

# ✨ How test selection works (Playwright projects)
	playwright.config.ts defines three projects to share the sanity suite by feature area (each with workers: 1 for stability):   
	job:1 — Availability, Forgot Password, Hours, LogIn/LogOut, Shifts
	job:2 — All Opportunity sanity specs
	job:3 — All Organization sanity specs
Run a single project locally with --project="job:X".   

# ✨ Page Object Model (POM)
	Each page/component lives under Automation.Tests.VmsUi/Locators/…Page.ts
	Tests import a Page Object and call intent-level methods (e.g., turnOnNotificationsForSignUp, navigateToPublicPageDesignTab, getEmailFromFirstNotification, etc.)
	**Page Objects use Playwright locators that favor:**   
	1) getByTestId where available   
	2) Chained .locator() when targeting sibling/child elements (e.g., toggles next to hidden <input type="checkbox">)   
	3) Minimal xpath= only where necessary (e.g., following-sibling::span[1])   

# ✨ Linting => ESLint is configured via .eslintrc.js:
	eslint:recommended, @typescript-eslint/recommended, plugin:playwright/recommended
	**Notable rules**:
	@typescript-eslint/no-unused-vars set to warn (ignores args prefixed with _)
	no-console as warn
	playwright/no-skipped-test disabled
Run: npx eslint .

# ✨ CI / CD
	GitHub Actions workflow: .github/workflows/vms.yml
	Schedule: every 6 hours on weekdays (0 */6 * * 1-5) + manual workflow_dispatch
	Steps:   
	1) Checkout & set Node 20   
	2) npm install + npx playwright install   
	3) npx playwright test   
	4) Upload HTML report artifact   
	5) Parse playwright-report/results.json for stats (total, pass, fail, skipped, flaky)   
	6) Slack notification (channel alerts-vms-ui) with run link

# ✨ Environment in CI is provided via repository secrets:    
	ADMIN_URL: ${{ secrets.QA_VMS_AUTOMATION_ADMIN_URL }}
	VOLUNTEER_URL: ${{ secrets.QA_VMS_AUTOMATION_VOLUNTEER_URL }}
	EMAIL: ${{ secrets.QA_VMS_AUTOMATION_MANAGER_ID }}
	PASSWORD: ${{ secrets.QA_VMS_AUTOMATION_MANAGER_PASSWORD }}
	EMAIL_VOLUNTEER: ${{ secrets.QA_VMS_AUTOMATION_VOLUNTEER_ID }}
	VOLUNTEER_PASSWORD: ${{ secrets.QA_VMS_AUTOMATION_VOLUNTEER_PASSWORD }}
	RESET_PASSWORD_EMAIL: ${{ secrets.QA_VMS_AUTOMATION_RESET_PASSWORD_ID }}
	READ_ONLY_MANAGER_EMAIL: ${{ secrets.QA_VMS_READ_ONLY_MANAGER_EMAIL }}
	READ_ONLY_MANAGER_PASSWORD: ${{ secrets.QA_VMS_READ_ONLY_MANAGER_PASSWORD }}
	ADMIN_HOME_URL: ${{ secrets.QA_VMS_ADMIN_HOME_PAGE_URL }}
	API_BASE_URL: ${{ secrets.QA_VMS_API_BASE_URL }}

**Artifacts:**   
playwright-html-report retained for 30 days.

# ✨ Conventions & tips:   
**Selectors**: Prefer data-testid → role → text → xpath (only when necessary).   
**Stability**: Many flows wait for domcontentloaded or load. Keep assertions close to actions (await expect(...)) and rely on chained locators over brittle selectors.   
**Retries**: Some page objects include light retry logic for historically slow screens (e.g., login). Keep retries short and observable; prefer isolating slowness in the POM (not in tests).   
**Soft assertions**: For non-blocking validations, use expect.soft(...) so the run continues while still reporting failures.  

# ✨ Troubleshooting:
**Tests flake only in CI**
1) Try running with the same project and --headed locally; verify any timing with trace=on-first-retry.   
2) Ensure the toggle helpers click the visible slider and assert the hidden checkbox (toBeChecked()).   

**Report didn’t upload**
1) The artifact step is set to run even if the job fails (if: ${{ !cancelled() }}); check the workflow logs for the upload step.   

**Env missing/empty**   
1) envConfig.ts reads directly from process.env. Make sure .env exists locally and that GitHub Secrets are set in the repo settings for CI.

