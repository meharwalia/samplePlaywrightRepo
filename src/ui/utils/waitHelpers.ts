import { Page } from '@playwright/test';

export async function waitForUrlToContain(page: Page, segment: string, timeout = 10_000): Promise<void> {
  await page.waitForURL(new RegExp(segment), { timeout });
}

export async function waitForNetworkIdle(page: Page, timeout = 5_000): Promise<void> {
  await page.waitForLoadState('networkidle', { timeout });
}

export async function pause(ms: number): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, ms));
}
