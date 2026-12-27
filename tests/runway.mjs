import { chromium } from "playwright";
import assert from "node:assert/strict";

const url = process.env.FAVORA_URL || "http://127.0.0.1:3000";
const browser = await chromium.launch({ channel: "chrome", headless: true });
const errors = [];
const names = ["The Ivory Edit", "Parisian Muse", "Midnight Affair", "Soft Romance", "Modern Icon", "Golden Hour"];
async function open(options) {
  const page = await browser.newPage(options);
  page.setDefaultTimeout(6000);
  page.on("console", m => {
    if (m.type() === "error") errors.push(m.text());
    if (m.type() === "warning") console.warn(m.text());
  });
  page.on("pageerror", e => errors.push(e.message));
  page.on("response", r => { if (r.status() >= 400) errors.push(r.url() + " " + r.status()); });
  await page.goto(url, {timeout: 60000});
  await page.locator(".performer[style]").first().waitFor();
  return page;
}
const button = (p, name) => p.getByRole("button", {name, exact: true});
const current = p => p.locator(".look-caption h2").innerText();
const closed = p => p.locator("dialog:not(.guide)").waitFor({state: "detached"});
async function close(p) {
  await p.keyboard.press("Escape");
  await closed(p);
}
async function settle(p) {
  await p.locator(".stage:not([data-moving])").waitFor();
}
async function checkPins(p, full) {
  const active = p.locator(".performer[data-current=true]");
  const pins = active.locator(".hotspot");
  const model = await active.locator("img").boundingBox();
  assert.equal(await pins.count(), 3);
  for (const pin of await pins.all()) {
    const pos = await pin.boundingBox();
    const [x, y] = await pin.evaluate(el => [parseFloat(el.style.left), parseFloat(el.style.top)]);
    assert.ok(Math.abs(pos.x + pos.width/2 - model.x - model.width*x/100) < 1);
    assert.ok(Math.abs(pos.y + pos.height/2 - model.y - model.height*y/100) < 1);
    if (!full) continue;
    const product = (await pin.getAttribute("aria-label")).slice(5);
    await pin.click();
    const row = p.locator('.piece-row button[aria-expanded="true"]');
    await row.waitFor();
    assert.ok((await row.innerText()).includes(product), product);
    await close(p);
  }
}
async function desktop() {
  const p = await open({viewport: {width: 1440, height: 900}});
  await button(p, "Pause runway").click();
  for (const name of names) {
    assert.equal(await current(p), name);
    await settle(p);
    await checkPins(p, true);
    console.log("Verified 3 linked hotspots:", name);
    await p.keyboard.press("ArrowRight");
  }
  await settle(p);
  assert.equal(await current(p), names[0]);
  await button(p, "Shop the look").click();
  await button(p, "Add full look to bag").click();
  await p.locator("dialog").getByRole("alert").waitFor();
  await button(p, "Save Cowl Neck Satin Dress to wishlist").click();
  await button(p, "Champagne").click();
  await button(p, "M").click();
  await button(p, "Add full look to bag").click();
  await p.getByText("Champagne · M", {exact:true}).waitFor();
  await p.getByText("$498",{exact:true}).waitFor();
  await button(p, "Increase Cowl Neck Satin Dress").click();
  await p.getByText("$783",{exact:true}).waitFor();
  await p.reload();
  await button(p, "Wishlist (1)").click();
  await p.locator("dialog").getByText("Cowl Neck Satin Dress", {exact:false}).first().waitFor();
  await button(p, "Remove Cowl Neck Satin Dress from wishlist").click();
  await close(p);
  await button(p, "Bag (4)").click();
  await button(p, "Decrease Cowl Neck Satin Dress").click();
  await button(p, "Remove").first().click();
  await p.getByText("$213",{exact:true}).waitFor();
  await button(p, "Continue shopping").click();
  await closed(p);
  await button(p,"Bag (2)").waitFor();
  await p.locator(".desktop-nav").getByText("Accessories").click();
  await p.locator(".arrival button").first().click();
  await button(p,"Add piece to bag").click();
  await p.getByText("$281",{exact:true}).waitFor();
  await close(p);
  await p.getByText("Back to top").click();
  await p.waitForFunction(() => scrollY === 0);
  await button(p, "All looks").click();
  await p.locator(".look-tile").last().click();
  await closed(p);
  await settle(p);
  assert.equal(await current(p), names[5]);
  await p.mouse.move(600,450);
  await p.mouse.down();
  await p.mouse.move(295,450,{steps:20});
  await p.waitForTimeout(160);
  await p.mouse.up();
  await settle(p);
  assert.equal(await current(p), names[0]);
  assert.equal(await p.locator("dialog").count(), 0);
  console.log("Passed sizes, colors, full look and piece, persistence, subtotal, wishlist, all looks, drag");
  await p.close();
}
async function phone() {
  const p = await open({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  await button(p,"Pause runway").tap();
  const cdp = await p.context().newCDPSession(p);
  for(let i=0;i<6;i++) {
    assert.equal(await current(p),names[i]);
    await settle(p);
    await checkPins(p,false);
    await cdp.send("Input.dispatchTouchEvent",{type:"touchStart",touchPoints:[{x:300,y:400}]});
    for(let x=290;x>=120;x-=10) await cdp.send("Input.dispatchTouchEvent",{type:"touchMove",touchPoints:[{x,y:400}]});
    await cdp.send("Input.dispatchTouchEvent",{type:"touchEnd",touchPoints:[]});
  }
  await settle(p);
  assert.equal(await current(p),names[0]);
  await p.locator(".hotspot").last().tap();
  await button(p,"Add piece to bag").tap();
  await p.getByText("$145",{exact:true}).last().waitFor();
  await close(p);
  await button(p,"Open menu").tap();
  await p.locator(".menu-list").getByText("Clothing").tap();
  await p.locator("dialog .piece-row").first().waitFor();
  await close(p);
  for(const [width,height] of [[320,640],[375,667],[430,932],[768,1024],[1024,768]]) {
    await p.setViewportSize({width,height});
    await p.waitForTimeout(160);
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth <= window.innerWidth));
    await checkPins(p,false);
  }
  console.log("Passed six touch swipes, mobile shopping, responsive pin alignment");
  await p.close();
}
async function timing() {
  const p = await open({viewport:{width:1280,height:800}});
  await p.mouse.move(15,15);
  await p.waitForTimeout(5300);
  assert.equal(await current(p),names[1]);
  await p.mouse.move(565,400);
  await p.waitForTimeout(5200);
  assert.equal(await current(p),names[1]);
  await button(p,"Shop the look").click();
  await p.mouse.move(15,15);
  await p.waitForTimeout(5200);
  assert.equal(await current(p),names[1]);
  await close(p);
  await p.keyboard.press("Tab");
  await p.locator(".stage").focus();
  await p.waitForTimeout(5200);
  assert.equal(await current(p),names[1]);
  await p.keyboard.press("ArrowLeft");
  assert.equal(await current(p),names[0]);
  await p.emulateMedia({reducedMotion:"reduce"});
  await p.locator(".stage").blur();
  await p.waitForTimeout(5400);
  assert.equal(await current(p),names[0]);
  assert.equal(await p.locator(".play").count(),0);
  console.log("Passed 5-second autoplay, hover, drawer, focus and reduced motion");
  await p.close();
}
try {
  const results=await Promise.allSettled([desktop(),phone(),timing()]);
  for (const r of results) if(r.status==="rejected") console.error(r.reason);
  console.log("Browser errors:",errors);
  assert.equal(errors.length,0);
  assert.ok(results.every(r=>r.status==="fulfilled"));
} finally { await browser.close(); }

