import assert from "node:assert/strict";
import { chromium, firefox, webkit } from "playwright";

const engine = process.env.VERSE_BROWSER || "chromium";
const browsers = { chromium, firefox, webkit };
const browser = await browsers[engine].launch({ headless: true });
const base = "http://127.0.0.1:4173/verse/";

async function check(viewport) {
  const context = await browser.newContext({ viewport });
  const page = await context.newPage();
  try {
    await page.goto(base);
    await page.evaluate(() => document.fonts.ready);
    const landing = await page.evaluate(() => {
      const hero = document.querySelector("main h1");
      const action = document.querySelector("a[href$='/write']");
      if (!hero || !action) throw new Error("Required landing elements absent");
      const h = getComputedStyle(hero);
      const b = getComputedStyle(document.body);
      const a = getComputedStyle(action);
      return {
        titleFamily: h.fontFamily,
        titleWeight: h.fontWeight,
        titleSize: parseFloat(h.fontSize),
        bodyBackground: b.backgroundColor,
        actionBackground: a.backgroundColor,
        actionRadius: a.borderRadius,
        hasOverflow: document.documentElement.scrollWidth > innerWidth + 1,
      };
    });
    assert.match(landing.titleFamily, /Crimson Text/i);
    assert.equal(landing.titleWeight, "400");
    assert.ok(landing.titleSize >= (viewport.width < 600 ? 42 : 52), JSON.stringify(landing));
    assert.equal(landing.bodyBackground, "rgb(255, 255, 255)");
    assert.equal(landing.actionBackground, "rgb(16, 76, 54)");
    assert.equal(landing.hasOverflow, false, JSON.stringify(landing));

    for (const route of ["", "study", "collection", "write"]) {
      if (route) await page.goto(base + route);
      await page.locator("main").waitFor();
      const inconsistent = await page.evaluate(() =>
        [...document.querySelectorAll("body *")].filter(element => {
          if (!element.getClientRects().length || !element.textContent.trim()) return false;
          const style = getComputedStyle(element);
          return !style.fontFamily.includes("Crimson Text") ||
            style.fontWeight !== "400" || style.fontStyle !== "normal";
        }).map(element => element.tagName)
      );
      assert.deepEqual(inconsistent, [], "Expected Crimson Text Regular on /" + route);
    }

    const writing = await page.evaluate(() => {
      const main = document.querySelector("main > div");
      const input = document.querySelector("#poem-content");
      if (!main || !input) throw new Error("Writing grid or editor not found");
      const display = getComputedStyle(main);
      const font = getComputedStyle(input);
      return {
        grid: display.display,
        columns: display.gridTemplateColumns.split(" ").length,
        font: font.fontFamily,
        hasOverflow: document.documentElement.scrollWidth > innerWidth + 1,
      };
    });
    assert.equal(writing.grid, "grid");
    assert.match(writing.font, /Crimson Text/i);
    assert.equal(writing.hasOverflow, false, JSON.stringify(writing));

    await page.getByLabel("Poem", { exact: true }).fill("Toast animation regression");
    await page.getByRole("button", { name: "Save poem" }).click();
    await page.getByText("Poem saved").first().waitFor();
    const animation = await page.locator("[data-state='open'].verse-toast").first()
      .evaluate(e => getComputedStyle(e).animationName);
    assert.ok(animation.includes("verse-toast-enter"), `Unexpected toast animation ${animation}`);
    console.log(`PASS (${engine}, ${viewport.width}px): theme, local fonts, responsive grid, landing, toast animation`);
  } finally {
    await context.close();
  }
}

try {
  await check({ width: 375, height: 812 });
  await check({ width: 1440, height: 900 });
} finally {
  await browser.close();
}
