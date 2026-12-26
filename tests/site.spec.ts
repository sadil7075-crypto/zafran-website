import { expect, test as base, type Page } from '@playwright/test';
import { grades } from '../src/data/grades';
import type { Lang, Slug } from '../src/data/types';
import { digits } from '../src/i18n/digits';
import { faLive } from '../src/i18n/fa-live';
import { faPages } from '../src/i18n/fa-pages';
import { link, slugs } from '../src/lib/links';

const pages: Slug[] = ['home', ...slugs];
const fa: Record<string, string> = { ...faPages, ...faLive };

// every test also fails on any console error, hydration warning, script error or failed request
const test = base.extend<{ quiet: void }>({
  quiet: [async ({ page }, use) => {
    const wrong: string[] = [];
    page.on('console', (m) => { if (['error', 'warning'].includes(m.type()) && !/status of 404|preload/i.test(m.text())) wrong.push(m.text()); });
    page.on('pageerror', (e) => wrong.push(e.message));
    await use();
    expect(wrong).toEqual([]);
  }, { auto: true }],
});

const ready = (page: Page) => page.waitForLoadState('networkidle');
const open = async (page: Page, lang: Lang, slug: Slug) => { await page.goto(link(lang, slug)); await ready(page); };
/** The header is hidden while reading down, so go up before using it. */
const toTop = async (page: Page) => { await page.evaluate(() => scrollTo(0, 0)); await expect(page.locator('.top')).toHaveClass('top'); };
const angle = (page: Page) => page.locator('.disc').evaluate((e) => { const m = new DOMMatrix(getComputedStyle(e).transform); return Math.round((Math.atan2(m.b, m.a) * 180) / Math.PI); });
const saved = (page: Page) => page.evaluate(() => JSON.parse(localStorage.getItem('zafran-basket') ?? '[]') as unknown);

for (const lang of ['en', 'fa'] as const) {
  const t = (s: string, v: Record<string, string | number> = {}) => digits(lang, (lang === 'fa' ? fa[s] : s).replace(/\{(\w+)\}/g, (_, k) => String(v[k])));
  const name = (i: number) => grades[i].name[lang];
  const other: Lang = lang === 'fa' ? 'en' : 'fa';

  test.describe(lang, () => {
    test('every page: status, language, title, links to the other language', async ({ request }) => {
      for (const slug of pages) {
        const res = await request.get(link(lang, slug)), html = await res.text();
        expect(res.status(), slug).toBe(200);
        expect(html).toContain(lang === 'fa' ? '<html lang="fa" dir="rtl"' : '<html lang="en" dir="ltr"');
        expect(html).toMatch(/<title>[^<]+<\/title>/);
        for (const l of ['en', 'fa'] as const) expect(html, slug).toMatch(new RegExp(`<link rel="alternate" hrefLang="${l}" href="${link(l, slug)}"`, 'i'));
      }
    });

    test('unknown address: the 404 page of the language', async ({ page, request }) => {
      for (const path of ['/nothing', '/a/b/c', '/saffron/x', '/404']) {
        const res = await request.get((lang === 'fa' ? '/fa' : '') + path);
        expect(res.status()).toBe(404);
        expect(await res.text()).toContain(`<html lang="${lang}"`);
      }
      await page.goto(`${lang === 'fa' ? '/fa' : ''}/nothing`);
      await expect(page.locator('h1')).toHaveText(t('Not here'));
      await page.locator(`.lg[lang=${other}]`).click();
      await expect(page.locator('html')).toHaveAttribute('lang', other);
      await expect(page.locator('h1')).toHaveText(other === 'fa' ? fa['Not here'] : 'Not here');
    });

    test('language switch opens the same page', async ({ page }) => {
      for (const slug of ['home', 'mongra', 'delivery'] as Slug[]) {
        await open(page, lang, slug);
        await page.locator(`.lg[lang=${other}]`).click();
        await expect(page).toHaveURL(link(other, slug));
        await expect(page.locator('html')).toHaveAttribute('dir', other === 'fa' ? 'rtl' : 'ltr');
      }
    });

    test('first section is one screen and titles stay modest', async ({ page }) => {
      test.setTimeout(240_000);
      for (const [width, height] of [[1920, 1080], [1440, 900], [1366, 680], [820, 1180], [390, 844], [360, 640]]) {
        await page.setViewportSize({ width, height });
        for (const slug of ['home', 'saffron', 'mongra', 'recipes', 'kehwa', 'guide', 'story', 'questions', 'basket', 'delivery', 'privacy', '404'] as Slug[]) {
          await open(page, lang, slug);
          const at = `${slug} ${width}x${height}`;
          const m = await page.evaluate(() => ({
            end: document.querySelector('.hero')!.getBoundingClientRect().bottom,
            action: document.querySelector('.hero .btn')?.getBoundingClientRect().bottom ?? 0,
            picture: [...document.querySelectorAll('.hero img')].some((i) => { const r = i.getBoundingClientRect(); return i.checkVisibility({ visibilityProperty: true }) && r.width > 80 && r.top < innerHeight - 40; }),
            size: parseFloat(getComputedStyle(document.querySelector('h1.title')!).fontSize),
          }));
          // on a phone the six grades run on below, but the first two begin on the first screen
          if (slug === 'saffron' && width <= 720) await expect(page.locator('.grid .card').first()).toBeInViewport();
          else expect(Math.abs(m.end - height), at).toBeLessThanOrEqual(1);
          expect(m.picture, at).toBe(true);
          expect(m.action, at).toBeLessThanOrEqual(height);
          expect(m.size, at).toBeLessThanOrEqual(92);
        }
      }
    });

    test('contact on a laptop: the whole form is on the first screen', async ({ page }) => {
      for (const [width, height] of [[1440, 900], [1366, 680]]) {
        await page.setViewportSize({ width, height });
        await open(page, lang, 'contact');
        expect(await page.locator('.contact').evaluate((e) => e.getBoundingClientRect().bottom)).toBeLessThanOrEqual(height + 1);
        await expect(page.locator('form .btn')).toBeInViewport({ ratio: 1 });
      }
    });

    // the angle of the flower: 90 degrees when the first petal points at the words, one petal is 60
    const start = lang === 'fa' ? 90 : -90, step = lang === 'fa' ? 60 : -60;
    const shown = (page: Page) => page.locator('.nm.on h2');

    test('flower: turns by itself, waits when asked to, and follows arrows, markers and petals', async ({ page }) => {
      test.setTimeout(60_000);
      await open(page, lang, 'home');
      await page.mouse.move(720, 20);
      await expect(shown(page)).toHaveText(name(0));
      await expect(shown(page)).toHaveText(name(1), { timeout: 6000 });
      await expect.poll(() => angle(page)).toBe(start + step);
      await expect(shown(page)).toHaveText(name(2), { timeout: 6000 });
      await page.locator('.hold').click();
      await expect(page.locator('.hold')).toHaveAttribute('aria-label', t('Start turning'));
      await page.mouse.move(720, 20);
      await page.waitForTimeout(4500);
      await expect(shown(page)).toHaveText(name(2));
      await expect(page.locator('.nm:visible')).toHaveCount(1);
      await page.locator('.arr.next').click();
      await expect(shown(page)).toHaveText(name(3));
      await page.locator('.arr.prev').click();
      await expect(shown(page)).toHaveText(name(2));
      await page.locator('.six button').nth(0).click();
      await expect(shown(page)).toHaveText(name(0));
      await page.locator('.arr.prev').click();
      await expect(shown(page)).toHaveText(name(5));
      await expect(page.locator('.six button').nth(5)).toHaveAttribute('aria-pressed', 'true');
      await expect(page.locator('.pick .btn')).toHaveAttribute('href', link(lang, grades[5].id));
      await expect.poll(() => angle(page)).toBe(start - step);
      // a real click on the petal beside the chosen one, two places on
      const box = (await page.locator('.leaf').nth(1).locator('path').first().boundingBox())!;
      await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
      await expect(shown(page)).toHaveText(name(1));
      expect(await page.evaluate(() => scrollY)).toBe(0);
    });

    test('flower: found where it was left after visiting a product and going back', async ({ page }) => {
      await open(page, lang, 'home');
      await page.locator('.six button').nth(3).click();
      await expect(shown(page)).toHaveText(name(3));
      await page.locator('.pick .btn').click();
      await expect(page).toHaveURL(link(lang, grades[3].id));
      await page.goBack();
      await expect(page).toHaveURL(link(lang, 'home'));
      await expect(shown(page)).toHaveText(name(3));
    });

    test('reduced motion: nothing turns by itself, the arrows still work', async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await open(page, lang, 'home');
      await page.waitForTimeout(4500);
      await expect(shown(page)).toHaveText(name(0));
      await page.locator('.arr.next').click();
      await expect(shown(page)).toHaveText(name(1));
      expect(await angle(page)).toBe(start + step);
      await open(page, lang, 'mongra');
      await page.mouse.wheel(0, 500);
      await page.waitForTimeout(300);
      expect(await page.locator('.view').evaluate((e) => (e as HTMLElement).style.getPropertyValue('--turn'))).toBe('');
    });

    test('header: stays, hides going down, returns as a bar, fresh on the next page', async ({ page }) => {
      await open(page, lang, 'home');
      const top = page.locator('.top');
      await page.evaluate(() => scrollTo(0, 30));
      await page.waitForTimeout(150);
      await expect(top).toHaveClass('top');
      await page.evaluate(() => scrollTo(0, 2000));
      await expect(top).toHaveClass('top away');
      await page.evaluate(() => scrollTo(0, 1800));
      await expect(top).toHaveClass('top bar');
      await page.locator('.top a[href$="/contact"]').click();
      await expect(page).toHaveURL(link(lang, 'contact'));
      await expect(top).toHaveClass('top');
      await expect(page.locator('#main')).toBeFocused();
      await page.evaluate(() => scrollTo(0, 500));
      await expect(top).toHaveClass('top away');
      expect(await top.evaluate(async (e) => { await Promise.all(e.getAnimations().map((a) => a.finished)); return e.getBoundingClientRect().bottom; })).toBeLessThanOrEqual(0);
    });

    test('menu: opens, closes with Escape and gives focus back, closes when a page is chosen', async ({ page }) => {
      await open(page, lang, 'story');
      const button = page.locator('.menu'), menu = page.locator('#menu');
      await button.click();
      await expect(menu).toBeVisible();
      await expect(button).toHaveText(t('Close'));
      await expect(button).toHaveAttribute('aria-expanded', 'true');
      await expect(menu.locator('[aria-current=page]')).toHaveText(t('Our story'));
      await page.keyboard.press('Escape');
      await expect(menu).toBeHidden();
      await expect(button).toBeFocused();
      await expect(button).toHaveText(t('Menu'));
      await button.click();
      await menu.locator('li a').nth(2).click();
      await expect(page).toHaveURL(link(lang, 'recipes'));
      await expect(menu).toBeHidden();
      await expect(page.locator('body')).not.toHaveClass(/open/);
      await page.goBack();
      await expect(page).toHaveURL(link(lang, 'story'));
      await expect(menu).toBeHidden();
    });

    test('thread diagram: pointing and keyboard focus', async ({ page }) => {
      await open(page, lang, 'pushal');
      const cut = page.locator('.cut'), x = () => cut.evaluate((e) => (e as HTMLElement).style.getPropertyValue('--x'));
      expect(await x()).toBe('67%');
      await cut.locator('li').nth(1).hover();
      await expect(cut).toHaveClass('cut set hot');
      expect(await x()).toBe('52%');
      await page.mouse.move(0, 0);
      await expect(cut).toHaveClass('cut set');
      await cut.locator('a').first().focus();
      await expect(cut).toHaveClass('cut set hot');
      expect(await x()).toBe('40%');
    });

    test('steeping slider: keyboard, colour, text, and after a refresh', async ({ page }) => {
      await open(page, lang, 'guide');
      const slider = page.locator('.dial input'), out = page.locator('.dial output'), band = page.locator('.steep');
      await slider.focus();
      await page.keyboard.press('Home');
      await expect(out).toHaveText(t('Threads in, clock starts'));
      await expect(band).toHaveCSS('background-color', 'rgb(255, 246, 226)');
      await page.keyboard.press('ArrowUp');
      await expect(out).toHaveText(t('After 1 minute'));
      await slider.fill('10');
      await expect(out).toHaveText(t('After {n} minutes', { n: 10 }));
      await expect(band).toHaveCSS('background-color', 'rgb(250, 184, 52)');
      await page.reload();
      await expect(out).toHaveText(t('After {n} minutes', { n: 10 }));
      await expect(slider).toHaveValue('10');
    });

    test('saffron: all six grades on the first screen, and the way to the comparison', async ({ page }) => {
      await open(page, lang, 'saffron');
      for (const card of await page.locator('.grid .card').all()) await expect(card).toBeInViewport({ ratio: 1 });
      const text = (await page.locator('.note p').boundingBox())!, button = (await page.locator('.note .btn').boundingBox())!;
      expect(text.x + text.width <= button.x || button.x + button.width <= text.x || text.y + text.height <= button.y).toBe(true);
      await page.locator('.note .btn').click();
      await expect(page.locator('#compare h2')).toBeInViewport();
    });

    test('product list: filters, and the choice is kept after going back and refreshing', async ({ page }) => {
      await open(page, lang, 'saffron');
      const cards = page.locator('.grid .card:visible');
      await expect(cards).toHaveCount(6);
      await page.locator('#grp-yellow').check({ force: true });
      await page.locator('#list-w-5').check({ force: true });
      await expect(cards).toHaveCount(3);
      await expect(cards.first().locator('img')).toHaveAttribute('src', '/img/pushal-5.webp');
      await cards.first().click();
      await expect(page).toHaveURL(link(lang, 'pushal'));
      await page.goBack();
      await expect(cards).toHaveCount(3);
      await expect(page.locator('#grp-yellow')).toBeChecked();
      await expect(page.locator('#list-w-5')).toBeChecked();
      await page.reload();
      await expect(cards).toHaveCount(3);
      await expect(page.locator('#list-w-5')).toBeChecked();
      await page.locator('.pill.wideonly').nth(1).click();
      await expect(page).toHaveURL(link(lang, 'contact'));
      await page.locator('.pill.wideonly').first().click();
      await expect(page).toHaveURL(link(lang, 'saffron'));
      await expect(cards).toHaveCount(6);
    });

    test('product page and basket, in both languages, after a refresh and when emptied', async ({ page }) => {
      await open(page, lang, 'mongra');
      await page.locator('#mongra-w-5').check({ force: true });
      const picture = page.locator('.view > .on');
      await expect(picture).toHaveAttribute('src', '/img/mongra-5.webp');
      await page.locator('.pics button').nth(1).click();
      await expect(picture).toHaveAttribute('src', '/img/mongra-close.webp');
      await page.locator('.pics button').nth(0).click();
      await expect(picture).toHaveAttribute('alt', t('{w} g of {n} saffron', { w: 5, n: name(0) }));
      await expect(page.locator('.much:visible')).toHaveText(t('{w} g is enough for about {k} pots of rice for four, at 20 threads each.', { w: 5, k: 125 }));
      await expect(page.locator('.price')).toHaveText(t('Price on request'));
      await page.locator('.deal .btn').click();
      await page.locator('.deal .btn').click();
      await expect(page.locator('.added')).toContainText(t('{w} g of {n} is in your basket.', { w: 5, n: name(0) }));
      await expect(page.locator('.count:visible')).toHaveText(digits(lang, 2));
      await page.locator('#mongra-w-1').check({ force: true });
      await expect(page.locator('.added')).toBeEmpty();
      await page.locator('.deal .btn').click();
      expect(await saved(page)).toEqual([{ id: 'mongra', w: 5, q: 2 }, { id: 'mongra', w: 1, q: 1 }]);

      await page.locator('.added a').click();
      await expect(page).toHaveURL(link(lang, 'basket'));
      await expect(page.locator('.ln')).toHaveCount(2);
      await page.locator(`.lg[lang=${other}]`).click();
      await expect(page).toHaveURL(link(other, 'basket'));
      await expect(page.locator('.ln b').first()).toHaveText(grades[0].name[other]);
      await expect(page.locator('.count:visible')).toHaveText(digits(other, 3));
      await page.locator('.ln').nth(1).locator('button').nth(1).click();
      await page.goBack();
      await expect(page).toHaveURL(link(lang, 'basket'));
      await expect(page.locator('.count:visible')).toHaveText(digits(lang, 4));
      await page.reload();
      await expect(page.locator('.ln .qty span').nth(1)).toHaveText(digits(lang, 2));
      await page.locator('.ln .rm').first().click();
      await page.locator('.ln .qty button').first().click();
      await page.locator('.ln .qty button').first().click();
      await expect(page.locator('.none')).toBeVisible();
      await expect(page.locator('form')).toBeHidden();
      await expect(page.locator('.count:visible')).toHaveCount(0);
      expect(await saved(page)).toEqual([]);
    });

    test('basket with packs: the packs and the way to the form are on the first screen', async ({ page }) => {
      await open(page, lang, 'home');
      await page.evaluate(() => localStorage.setItem('zafran-basket', JSON.stringify([{ id: 'mongra', w: 5, q: 2 }, { id: 'pushal', w: 2, q: 1 }])));
      for (const [width, height] of [[1440, 900], [390, 844]]) {
        await page.setViewportSize({ width, height });
        await open(page, lang, 'basket');
        await expect(page.locator('.ln')).toHaveCount(2);
        await expect(page.locator('.ln').nth(1)).toBeInViewport({ ratio: 1 });
        await expect(page.locator('.hero .btn:visible')).toBeInViewport({ ratio: 1 });
        await page.locator('.hero .btn:visible').click();
        await expect(page.locator('#b-name')).toBeInViewport();
      }
    });

    test('order form: checks, Persian digits, message follows the basket, copying', async ({ page, browserName }) => {
      await open(page, lang, 'negin');
      await page.locator('.deal .btn').click();
      await page.locator('.added a').click();
      const err = page.locator('.err:visible');
      await page.locator('form .btn').click();
      await expect(err).toHaveText([t('Add your name.'), t('Add an email or phone number so we can reply.'), t('Add the town or city to deliver to.')]);
      await expect(page.locator('#b-name')).toBeFocused();
      await expect(page.locator('#b-name')).toHaveAttribute('aria-invalid', 'true');
      await page.locator('#b-name').fill('Sara');
      await expect(err).toHaveCount(2);
      await page.locator('#b-reach').fill('۱۲۳');
      await expect(err.first()).toHaveText(t('Check this. It should be an email address or a phone number.'));
      await page.locator('#b-reach').fill('۰۹۱۲۳۴۵۶۷۸۹');
      await page.locator('#b-place').fill('Herat');
      await expect(err).toHaveCount(0);
      await page.locator('form .btn').click();
      const area = page.locator('.ready textarea');
      await expect(page.locator('.ready')).toBeFocused();
      const text = (q: number) => `${t('Hello, I would like to order:')}\n- ${t('{q} x {n}, {w} g', { q, n: name(1), w: 2 })}\n\n${t('Deliver to:')} Herat\n${t('Name:')} Sara\n${t('Reply to:')} ۰۹۱۲۳۴۵۶۷۸۹`;
      await expect(area).toHaveValue(text(1));
      await page.locator('.ln .qty button').nth(1).click();
      await expect(area).toHaveValue(text(2));
      await expect(page.locator('.ready .acts > *')).toHaveText([t('Copy message')]);
      if (browserName === 'chromium') await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
      await page.locator('.ready .acts button').click();
      await expect(page.locator('.ready .acts button')).toHaveText(t('Copied'));
      if (browserName === 'chromium') expect((await page.evaluate(() => navigator.clipboard.readText())).replace(/\r/g, '')).toBe(text(2));
    });

    test('contact form: a half-written message survives going back', async ({ page }) => {
      await open(page, lang, 'contact');
      await page.locator('#c-name').fill('Ali');
      await page.locator('#c-topic').selectOption({ index: 2 });
      await page.locator('#c-msg').fill('One\nTwo');
      await toTop(page);
      await page.locator('.logo').click();
      await expect(page).toHaveURL(link(lang, 'home'));
      await page.goBack();
      await expect(page.locator('#c-name')).toHaveValue('Ali');
      await expect(page.locator('#c-topic')).toHaveValue(t('A gift'));
      await page.locator('#c-reach').fill('not an address');
      await page.locator('#c-msg').click();
      await expect(page.locator('#c-reach-e')).toHaveText(t('Check this. It should be an email address or a phone number.'));
      await page.locator('#c-reach').fill('ali@example.com');
      await page.locator('form .btn').click();
      await expect(page.locator('.ready textarea')).toHaveValue(`${t('A gift')}\n\nOne\nTwo\n\nAli\n${t('Reply to:')} ali@example.com`);
      await expect(page.locator('form')).toBeHidden();
      const [first, last] = await Promise.all([0, 1].map((i) => page.locator('.acts button').nth(i).boundingBox()));
      expect(first!.x + first!.width <= last!.x || last!.x + last!.width <= first!.x).toBe(true);
      await page.locator('.acts button').last().click();
      await expect(page.locator('.ready')).toBeHidden();
      await expect(page.locator('#c-name')).toBeFocused();
      await expect(page.locator('#c-msg')).toHaveValue('One\nTwo');
      await toTop(page);
      await page.locator('.logo').click();
      await expect(page).toHaveURL(link(lang, 'home'));
      await page.locator('.top a[href$="/contact"]').click();
      await expect(page.locator('#c-name')).toHaveValue('');
    });

    test('questions open, close and are found as they were left', async ({ page }) => {
      await open(page, lang, 'questions');
      const isOpen = () => page.locator('details').evaluateAll((d) => d.map((x) => (x as HTMLDetailsElement).open));
      await page.locator('summary').nth(0).click();
      await page.locator('summary').nth(3).click();
      await expect.poll(isOpen).toEqual([false, false, false, true, false, false, false]);
      await page.locator('.ask .btn').click();
      await expect(page).toHaveURL(link(lang, 'contact'));
      await page.goBack();
      await expect.poll(isOpen).toEqual([false, false, false, true, false, false, false]);
    });

    test('keyboard: skip link and visible focus', async ({ page, browserName }) => {
      test.skip(browserName === 'webkit', 'Safari only tabs to links when the visitor turns that on');
      await open(page, lang, 'recipes');
      await page.keyboard.press('Tab');
      await expect(page.locator('.skip')).toBeFocused();
      await expect(page.locator('.skip')).toBeInViewport();
      await page.keyboard.press('Enter');
      await expect(page.locator('#main')).toBeFocused();
      await page.keyboard.press('Tab');
      const first = page.locator('.rcard').first();
      await expect(first).toBeFocused();
      await expect(first).toHaveCSS('outline-style', 'solid');
    });

    test('walks every page through its own links without an error', async ({ page }) => {
      await open(page, lang, 'home');
      for (const slug of slugs) {
        const a = page.locator(`#main a[href="${link(lang, slug)}"], .foot a[href="${link(lang, slug)}"]`).last();
        if (!(await a.count())) await page.locator(`.foot a[href="${link(lang, grades.some((g) => g.id === slug) ? 'saffron' : slug.includes('-') || slug === 'kehwa' ? 'recipes' : 'home')}"]`).click();
        if (slug === 'basket') { await page.locator('.top a[href$="/basket"]:visible').click(); } else await a.click();
        await expect(page).toHaveURL(link(lang, slug));
        await expect(page.locator('h1')).toBeVisible();
      }
    });
  });
}

test('the basket follows changes made in another tab', async ({ context, page }) => {
  await open(page, 'en', 'home');
  const second = await context.newPage();
  await open(second, 'fa', 'lacha');
  await second.locator('.deal .btn').click();
  await expect(page.locator('.count:visible')).toHaveText('1');
});
