import { test as base, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

// OPFS is unavailable in Playwright's ephemeral WebKit contexts. Use a fresh
// persistent profile for each test; this also exercises disk-backed storage.
const test = base.extend({
  context: async ({ context, browserName, playwright }, use, testInfo) => {
    if (browserName !== 'webkit') { await use(context); return; }
    const persistent = await playwright.webkit.launchPersistentContext(testInfo.outputPath('profile'), {
      baseURL: 'http://127.0.0.1:5173', viewport: { width: 1440, height: 1000 },
    });
    await use(persistent); await persistent.close();
  },
});

const open = async (page) => {
  await page.goto('/');
  await expect(page.locator('#startup-status')).toBeHidden();
  await expect(page.locator('#add-transaction')).toBeEnabled();
};
const add = async (page, description, amount = '42.50') => {
  await page.getByRole('button', { name: 'Add transaction', exact: true }).click();
  await page.getByLabel('Amount (USD)').fill(amount);
  await page.getByLabel('Description', { exact: true }).fill(description);
  await page.getByRole('button', { name: 'Save transaction', exact: true }).click();
  await expect(page.locator('#transaction-dialog')).not.toBeVisible();
};

test('sample migration, persistent personal entries, local chat and offline restart', async ({ page, context }) => {
  const errors = []; page.on('pageerror', (error) => errors.push(error.message));
  await open(page);
  await expect(page.locator('#spending-total')).toHaveText('$1,661.95');
  await page.locator('#ledger-mode').selectOption('personal');
  await expect(page.locator('#spending-total')).toHaveText('$0.00');
  await add(page, 'Browser groceries');
  await expect(page.locator('#spending-total')).toHaveText('$42.50');
  await page.locator('#question').fill('How much did I save all time?');
  await page.getByRole('button', { name: 'Send question' }).click();
  await expect(page.locator('#chat-log')).toContainText('−$42.50'.replace('−', '-'));
  await page.evaluate(async () => { await navigator.serviceWorker.ready; if (!navigator.serviceWorker.controller) await new Promise((resolve) => navigator.serviceWorker.addEventListener('controllerchange', resolve, { once: true })); });
  await page.reload();
  await expect(page.locator('#startup-status')).toBeHidden();
  await expect(page.locator('#ledger-mode')).toHaveValue('personal');
  await expect(page.locator('#spending-total')).toHaveText('$42.50');
  await context.setOffline(true);
  await page.reload();
  await expect(page.locator('#startup-status')).toBeHidden();
  await expect(page.locator('#ledger-mode')).toHaveValue('personal');
  await expect(page.locator('#spending-total')).toHaveText('$42.50');
  await add(page, 'Offline coffee', '5.00');
  await expect(page.locator('#spending-total')).toHaveText('$47.50');
  await page.locator('#question').fill('How much did I spend all time?');
  await page.getByRole('button', { name: 'Send question' }).click();
  await expect(page.locator('#chat-log')).toContainText('You spent $47.50');
  await context.setOffline(false);
  expect(errors).toEqual([]);
});

test('a second tab is blocked and can recover after the owner closes', async ({ page, context }) => {
  await open(page);
  const second = await context.newPage(); await second.goto('/');
  await expect(second.locator('#startup-status')).toContainText('already open in another tab');
  await expect(second.locator('#add-transaction')).toBeDisabled();
  await page.close();
  await second.getByRole('button', { name: 'Retry', exact: true }).click();
  await expect(second.locator('#startup-status')).toBeHidden();
  await expect(second.locator('#spending-total')).toHaveText('$1,661.95');
});

test('delete, restore, backup download and separate recovery ledger', async ({ page }) => {
  await open(page); await page.locator('#ledger-mode').selectOption('personal');
  await add(page, 'Recover this entry', '12.34');
  await page.getByRole('button', { name: /Recover this entry/ }).click();
  page.once('dialog', (dialog) => dialog.accept());
  await page.getByRole('button', { name: 'Delete', exact: true }).click();
  await expect(page.locator('#spending-total')).toHaveText('$0.00');
  await page.getByRole('button', { name: 'Data & sync' }).click();
  await expect(page.locator('#data-dialog')).toContainText('Recover this entry');
  await page.getByRole('button', { name: 'Restore', exact: true }).click();
  await expect(page.locator('#spending-total')).toHaveText('$12.34');
  const downloadEvent = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Export full backup', exact: true }).click();
  const download = await downloadEvent; const backup = JSON.parse(await readFile(await download.path(), 'utf8'));
  expect(backup.currency).toBe('USD'); expect(backup.operations.length).toBe(3);
  await page.locator('#data-dialog input[type=file]').setInputFiles({ name: 'backup.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(backup)) });
  await expect(page.locator('#data-dialog')).toContainText('Recovered ledger');
  await expect(page.locator('#spending-total')).toHaveText('$12.34');
  await page.getByRole('button', { name: 'Open device-only ledger', exact: true }).click();
  await expect(page.locator('#data-dialog')).toContainText('My ledger');
  await page.getByRole('button', { name: 'Close', exact: true }).click();
  await page.screenshot({ path: resolve('test-results/desktop-ledger.png'), fullPage: true });
});

test('legacy personal storage migrates once without losing data', async ({ page }) => {
  await page.addInitScript(() => {
    if (!localStorage.getItem('legacy-fixture')) {
      localStorage.setItem('pocket-ledger:mode', JSON.stringify('personal'));
      localStorage.setItem('pocket-ledger:entries:personal', JSON.stringify([{ id: 'legacy-1', date: '2026-11-20', description: 'Legacy expense', type: 'expense', category: 'Bills', amountCents: 12345 }]));
      localStorage.setItem('legacy-fixture', '1');
    }
  });
  await open(page);
  await expect(page.locator('#spending-total')).toHaveText('$123.45');
  await page.evaluate(() => localStorage.setItem('pocket-ledger:entries:personal', '[]'));
  await page.reload(); await expect(page.locator('#startup-status')).toBeHidden();
  await page.locator('#ledger-mode').selectOption('personal');
  await expect(page.locator('#spending-total')).toHaveText('$123.45');
});

test('a complete browser restart retains entries and reopens offline', async ({ playwright, browserName }, testInfo) => {
  // Keep Chromium's cache files under Windows' path-length limit.
  const profile = resolve('.tools', 'browser-profiles', crypto.randomUUID().slice(0, 8));
  const options = { baseURL: 'http://127.0.0.1:5173', viewport: { width: 1440, height: 1000 }, ...(testInfo.project.use.channel ? { channel: testInfo.project.use.channel } : {}) };
  let context = await playwright[browserName].launchPersistentContext(profile, options);
  try {
    let page = await context.newPage(); await open(page);
    await page.locator('#ledger-mode').selectOption('personal');
    await add(page, 'Survives browser restart', '19.99');
    await expect(page.locator('#offline-status')).toHaveText('Offline app is ready');
    await context.close();
    context = await playwright[browserName].launchPersistentContext(profile, { ...options, offline: true });
    page = await context.newPage(); await open(page);
    await expect(page.locator('#ledger-mode')).toHaveValue('personal');
    await expect(page.locator('#spending-total')).toHaveText('$19.99');
    await expect(page.locator('#transaction-rows')).toContainText('Survives browser restart');
  } finally { await context.close(); }
});
