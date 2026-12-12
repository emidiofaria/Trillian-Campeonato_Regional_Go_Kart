import { expect, test } from '@playwright/test';

import { FIXTURE, N } from './season';

test('standings table is accessible and lists every pilot and 7 GPs', async ({ page }) => {
  await page.goto('./');
  const table = page.locator('#classificacao table');
  await expect(table.locator('caption')).toHaveCount(1);
  await expect(table.locator('thead th[scope="col"]')).toHaveCount(12);
  await expect(table.locator('tbody th[scope="row"]')).toHaveCount(N);
  await expect(page.locator('#classificacao [role="region"][tabindex="0"]')).toHaveCount(1);
});

test.describe('production season', () => {
  test.skip(FIXTURE, 'production data only');

  test('GP1 and GP2 are scored and the remaining GPs are not run', async ({ page }) => {
    await page.goto('./');
    await expect(page.getByTestId('season-not-started')).toHaveCount(0);
    const rows = page.locator('#classificacao tbody tr');
    await expect(rows.locator('th[scope="row"]')).toHaveText([
      /Emídio/,
      /Torres/,
      /P\. Oliveira/,
      /Dinis/,
      /Joel/,
      /André Júlio/,
      /P\. Queirós/,
    ]);
    await expect(rows.locator('td:first-child')).toHaveText([
      /^\s*1\D/,
      /^\s*2\D/,
      /^\s*3\D/,
      /^\s*4\D/,
      /^\s*5\D/,
      /^\s*6\D/,
      /^\s*7\D/,
    ]);
    await expect(rows.first()).toContainText('Líder');
    const emidio = rows.first().locator('td');
    await expect(emidio.nth(1)).toHaveText('36');
    await expect(emidio.nth(2)).toHaveText('24');
    await expect(emidio.nth(3)).toHaveText('12');
    await expect(emidio.nth(4)).toContainText('volta mais rápida do GP');
    await expect(emidio.nth(4).getByTestId('gp-breakdown')).toContainText('14 + 7');
    const torres = page.locator('tr[data-pilot="torres"] td');
    await expect(torres.nth(1)).toHaveText('33');
    await expect(torres.nth(4).getByTestId('gp-breakdown')).toContainText('12 + 3');
    await expect(torres.nth(5).getByTestId('gp-breakdown')).toContainText('14 + 4');
    await expect(page.locator('tr[data-pilot="andre-julio"] td').nth(5)).toContainText(
      'volta mais rápida do GP',
    );
    await expect(page.locator('#classificacao tbody').getByText('Não realizado')).toHaveCount(
      5 * N,
    );
  });
});

test.describe('fixture season', () => {
  test.skip(!FIXTURE, 'fixture data only');

  test('orders pilots by computed standings and marks leader, VR and absences', async ({
    page,
  }) => {
    await page.goto('./');
    const rows = page.locator('#classificacao tbody tr');
    await expect(rows.locator('th[scope="row"]')).toHaveText([
      /Emídio/,
      /P\. Queirós/,
      /Dinis/,
      /Joel/,
      /Torres/,
    ]);
    const leader = rows.first();
    await expect(leader).toContainText('Líder');
    await expect(leader.locator('td').nth(1)).toHaveText('40');

    const pq = page.locator('tr[data-pilot="p-queiros"] td');
    await expect(pq.nth(1)).toHaveText('33');
    await expect(pq.nth(4)).toContainText('volta mais rápida do GP');
    await expect(pq.nth(4).getByTestId('gp-breakdown')).toContainText('8 + 5');

    const joel = page.locator('tr[data-pilot="joel"] td');
    await expect(joel.nth(5)).toContainText('Falta, 0 pontos');
    await expect(joel.nth(7)).toContainText('Não realizado');
    await expect(page.getByTestId('season-not-started')).toHaveCount(0);
  });
});
