import { expect, test } from '@playwright/test';

const PLAY = 'https://play.google.com/store/apps/details?id=io.github.emidiofaria.trillian';
const SITE = 'https://emidiofaria.github.io/Trillian-website/';

test('no sponsor hero before the standings; the next-GP banner owns the only h1', async ({
  page,
}) => {
  await page.goto('./');
  await expect(page.locator('#hero-titulo')).toHaveCount(0);
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('h1')).toHaveAttribute('id', 'proximo-gp-titulo');
  await expect(page.locator('#classificacao-titulo')).toHaveJSProperty('tagName', 'H2');
});

test('sponsor section links to the app with safe external links', async ({ page }) => {
  await page.goto('./');
  const sponsor = page.locator('#patrocinador');
  for (const [name, href] of [
    [/^Obter no Google Play/, PLAY],
    [/^Visitar Website da Trillian/, SITE],
  ] as const) {
    const link = sponsor.getByRole('link', { name });
    await expect(link).toHaveAttribute('href', href);
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  }
});

test('labelled links include their visible text in the accessible name (WCAG 2.5.3)', async ({
  page,
}) => {
  await page.goto('./');
  const mismatches = await page.locator('a[aria-label]').evaluateAll((links) =>
    links
      .map((a) => ({
        label: (a.getAttribute('aria-label') ?? '').toLowerCase(),
        text: (a.textContent ?? '').replace(/\s+/g, ' ').trim().toLowerCase(),
      }))
      .filter(({ label, text }) => text && !label.includes(text)),
  );
  expect(mismatches).toEqual([]);
});
