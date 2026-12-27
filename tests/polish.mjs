import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({channel:"chrome"});
const url = process.env.FAVORA_URL || "http://127.0.0.1:3000/";
const errors = [];
try {
  const page = await browser.newPage({ viewport:{width:1366,height:850} });
  page.setDefaultTimeout(8000);
  page.on("console", msg => {
    if(msg.type()==="error" || /hydration|hydrated/i.test(msg.text())) errors.push(msg.text());
  });
  page.on("pageerror", e=>errors.push(e.message));
  await page.addInitScript(() => {
    const observer = new MutationObserver(records => {
      for (const record of records) for (const el of record.addedNodes) {
        if (el.nodeName === "DIV") el.setAttribute("bis_skin_checked","1");
        if (el.nodeName === "BODY") {
          el.setAttribute("bis_register","sample");
          el.setAttribute("__processed_893211dd-1754-4f36-b658-6222237acb14__","true");
        }
      }
    });
    observer.observe(document, { childList:true, subtree:true });
    document.addEventListener("DOMContentLoaded", () => observer.disconnect());
  });
  await page.goto(url,{timeout:60000});
  const btn = name=>page.getByRole("button",{name,exact:true});
  await page.locator(".performer[style]").first().waitFor();
  await btn("Pause runway").click();
  assert.equal(await page.locator("body").getAttribute("bis_register"),"sample");
  const pin=page.locator(".stage .hotspot").first();
  await pin.hover();
  await page.waitForTimeout(400);
  assert.equal(await pin.locator("em").evaluate(el=>getComputedStyle(el).opacity),"1");
  assert.match(await pin.locator("em").innerText(),/Satin Dress.*285/s);
  await page.locator(".complete").click();
  await btn("Size Guide").click();
  await btn("inches").click();
  assert.equal(await page.locator(".guide td").first().innerText(),"31.5");
  await btn("cm").click();
  assert.equal(await page.locator(".guide td").first().innerText(),"80");
  await page.keyboard.press("Escape");
  await btn("M").click();
  await btn("Close panel").click();
  await page.locator(".complete").click();
  await page.locator("dialog").getByText("$498",{exact:true}).waitFor();
  await btn("Continue shopping").click();
  await page.locator(".desktop-nav").getByText("Clothing").click();
  await page.waitForFunction(()=>document.querySelector("#arrivals").getBoundingClientRect().top<3);
  assert.equal(await page.locator(".arrival").count(),7);
  await page.locator(".arrival button[aria-pressed]").first().click();
  await page.reload();
  await btn("Bag (3)").waitFor();
  await btn("Wishlist (1)").waitFor();
  await page.waitForTimeout(500);
  console.log("Extension markers, saved state, labels, guide, bundle and filtered arrivals tested.", errors);
  assert.deepEqual(errors,[]);
} finally {await browser.close()}



