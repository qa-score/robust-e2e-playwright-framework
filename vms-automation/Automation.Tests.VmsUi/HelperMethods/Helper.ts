import { faker } from '@faker-js/faker';
import { Page } from '@playwright/test';
import { config } from '../envConfig';
import { LoginComponent } from '../Locators/LogInPage';
import type { Download } from '@playwright/test';

let loginPage: LoginComponent;

const { adminUrl, email, password } = config;
export async function getRandomString(length = 10) {
  const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  return Array.from({ length }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
}

export async function waitForLoaderToDisappear(page: Page) {
  const loader = page.locator('#staticLoadingScreen');
  try {
    await loader.waitFor({
      state: 'hidden',
      timeout: 8000,
    });
  } catch {
    void 0;
  }
}

export async function navigationToPublicPageLink(page: Page) {
  const publicPageUrl = `${adminUrl.replace(/#\/login$/, '')}#/join-party?k=t2m62js1q48x78`;
  await page.goto(publicPageUrl);
  await waitForLoaderToDisappear(page);
}

export async function generateSecurePassword(): Promise<string> {
  const upper = faker.random.alpha({ count: 1, casing: 'upper' });
  const lower = faker.random.alpha({ count: 1, casing: 'lower' });
  const number = faker.random.numeric(1);
  const special = faker.helpers.arrayElement(['!', '@', '#', '$', '%', '^', '&', '*']);

  let remaining = '';
  for (let i = 0; i < 4; i++) {
    const char = faker.random.alpha({ count: 1 });
    remaining += Math.random() < 0.5 ? char.toUpperCase() : char.toLowerCase();
  }

  const allChars = upper + lower + number + special + remaining;
  return faker.helpers.shuffle([...allChars]).join('');
}

export async function navigateToAdmin(page: Page) {
  const profileIcon = page.locator('#profile-menu-button');
  const volunteerSwitchLink = page.getByRole('menuitem', { name: 'Switch to Volunteer View' });
  await profileIcon.waitFor({ state: 'visible' });
  await profileIcon.click();
  await volunteerSwitchLink.waitFor({
    state: 'visible',
  });
  await volunteerSwitchLink.click();
  await page.waitForLoadState('load');
  await page.waitForURL('**/#/home', { timeout: 15000 });
}

export async function softReloadAdminDashboard(page: Page) {
  loginPage = new LoginComponent(page);
  const adminOrigin = new URL(adminUrl).origin;
  await page.goto(`${adminOrigin}/admin/`, { waitUntil: 'domcontentloaded' });
  await page.reload({ waitUntil: 'domcontentloaded' });
  const loader = page.locator('#staticLoadingScreen');
  try {
    await loader.waitFor({ state: 'hidden', timeout: 60_000 });
  } catch {
    void 0;
  }
  await loginPage.loginInfo(email, password);
  await page.waitForLoadState('load');
}

// Shape of what we return after parsing the CSV
export type Csv = { filename: string; headers: string[]; rows: string[][]; raw: string };

/**
 * Parse one CSV line into cells.
 * - Supports quoted fields
 * - Supports escaped quotes inside quotes ("")
 * - Splits on commas only when NOT inside quotes
 */

function parseCsvLine(line: string): string[] {
  const out: string[] = [];
  let cell = '';
  let q = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (q && line[i + 1] === '"') {
        cell += '"';
        i++;
      } else q = !q;
    } else if (ch === ',' && !q) {
      out.push(cell.trim());
      cell = '';
    } else cell += ch;
  }
  out.push(cell.trim());
  return out;
}

/**
 * Read a Playwright Download into a CSV object.
 * - Streams the file (no need to write to disk)
 * - Strips BOM if present
 * - Splits into header + data rows
 */
async function readCsvFromDownload(download: Download): Promise<Csv> {
  const stream = await download.createReadStream();
  if (!stream) throw new Error('no stream from download');
  let raw = '';
  for await (const chunk of stream) raw += chunk.toString('utf8');
  raw = raw.replace(/^\uFEFF/, ''); // strip BOM
  const lines = raw.split(/\r?\n/).filter(Boolean);

  // First line is the header; the rest are data
  const [hdr = '', ...rest] = lines;
  const headers = hdr ? parseCsvLine(hdr) : [];
  const rows = rest.map(parseCsvLine);
  return { filename: download.suggestedFilename(), headers, rows, raw };
}
export { readCsvFromDownload };

export const adminBase = adminUrl.split('/#/')[0].replace(/\/+$/, '');
export const adminHash = (hashPath: string) => `${adminBase}/#/${hashPath.replace(/^\/+/, '')}`;

export type CreateEventResponse = {
  eventId?: number;
  eventDto?: { eventId?: number } | null;
};

export const getEventIdFromCreateResponse = (body: unknown): number => {
  const data = body as CreateEventResponse;

  if (typeof data.eventId === 'number') return data.eventId;
  if (data.eventDto && typeof data.eventDto.eventId === 'number') return data.eventDto.eventId;

  throw new Error('CreateEvent response did not contain an event id');
};
