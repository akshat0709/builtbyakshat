import { test, expect } from "@playwright/test";
import { PRODUCTS } from "../data/products";
import { CASE_STUDIES } from "../data/case-studies";
import { SKILL_GROUPS } from "../data/skills";

const slugs = Object.keys(PRODUCTS);

test("project data is consistent", () => {
  for (const [slug, p] of Object.entries(PRODUCTS)) {
    expect(p.slug).toBe(slug);
    for (const r of p.related) expect(slugs).toContain(r);
    const study = CASE_STUDIES[slug];
    for (const d of [study?.architecture, study?.workflow]) {
      if (!d) continue;
      const ids = d.nodes.map((n) => n.id);
      for (const e of d.edges) {
        expect(ids).toContain(e.from);
        expect(ids).toContain(e.to);
      }
    }
  }
  for (const s of SKILL_GROUPS.flatMap((g) => g.skills)) for (const u of s.usedIn) expect(slugs).toContain(u);
});

test("old links and printed QR codes reach the case study", async ({ page }) => {
  for (const slug of slugs) {
    for (const old of [`/?ref=${slug}`, `/?ref=qr-${slug}`, `/built/${slug}`]) {
      await page.goto(old);
      expect(new URL(page.url()).pathname, old).toBe(`/projects/${slug}`);
    }
  }
  for (const [old, now] of [["/built", "/projects"], ["/toolbox", "/skills"]]) {
    await page.goto(old);
    expect(new URL(page.url()).pathname, old).toBe(now);
  }
});

test("an unknown ref shows the homepage and is never echoed", async ({ page }) => {
  await page.goto(`/?ref=${encodeURIComponent('<script>alert("xss")</script>')}`);
  await expect(page.locator("h1")).toContainText("Akshat Gupta, full-stack engineer");
  expect(await page.content()).not.toContain('alert("xss")');
});

test("each case study has its own title, canonical address and preview image", async ({ page, request }) => {
  for (const slug of slugs) {
    const res = await page.goto(`/projects/${slug}`);
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveText(PRODUCTS[slug].name);
    await expect(page).toHaveTitle(`${PRODUCTS[slug].name} | Akshat Gupta`);
    expect(await page.locator('link[rel="canonical"]').getAttribute("href")).toMatch(new RegExp(`/projects/${slug}$`));
    expect(await page.locator('meta[property="og:image"]').getAttribute("content")).toContain(`ref=${slug}`);
    const og = await request.get(`/api/og?ref=${slug}`);
    expect(og.headers()["content-type"]).toContain("image/png");
    expect((await og.body()).length).toBeGreaterThan(5000);
  }
});

test("every internal link and asset on every page resolves", async ({ page, request }) => {
  test.setTimeout(120_000);
  const seen = new Set<string>();
  const queue = ["/", "/embed"];
  while (queue.length) {
    const path = queue.pop()!;
    if (seen.has(path)) continue;
    seen.add(path);
    const res = await request.get(path);
    expect(res.status(), path).toBe(200);
    if (!res.headers()["content-type"]?.includes("text/html")) continue;
    await page.goto(path);
    const { urls, missing } = await page.evaluate(() => ({
      urls: Array.from(document.querySelectorAll<HTMLElement>("a[href], img[src]"))
        .map((el) => new URL((el.getAttribute("href") ?? el.getAttribute("src"))!, location.href))
        .filter((u) => u.origin === location.origin)
        .map((u) => u.pathname + u.search),
      missing: Array.from(document.querySelectorAll('a[href^="#"]')).map((a) => a.getAttribute("href")!).filter((h) => !document.querySelector(h)),
    }));
    expect(missing, `anchors on ${path}`).toEqual([]);
    queue.push(...urls);
  }
  expect(seen.size).toBeGreaterThan(20);
});

test("the approval demo refuses, approves, voids and sends", async ({ page }) => {
  await page.goto("/");
  const status = page.getByRole("region", { name: "Try to send this invoice" }).getByRole("status");
  await page.getByRole("button", { name: "Send" }).click();
  await expect(status).toContainText("Refused");
  await page.getByRole("button", { name: "Approve this content" }).click();
  await expect(status).toContainText("Approved");
  await page.getByLabel("Amount").fill("42001");
  await expect(status).toContainText("voided");
  await page.getByRole("button", { name: "Send" }).click();
  await expect(status).toContainText("Refused");
  await page.getByRole("button", { name: "Approve this content" }).click();
  await page.getByRole("button", { name: "Send" }).click();
  await expect(status).toContainText("Sent once");
  await expect(page.getByLabel("Amount")).toBeDisabled();
});

test("diagrams work by keyboard and enlarge", async ({ page }) => {
  await page.goto("/projects/opsly");
  const figure = page.locator("#architecture figure").first();
  await figure.getByRole("button", { name: /^Edge Functions/ }).focus();
  await page.keyboard.press("Enter");
  await expect(figure.locator('[aria-live="polite"]').first()).toContainText("Check the caller first");
  await figure.getByRole("button", { name: "Enlarge diagram" }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByRole("button", { name: "Zoom in" }).click();
  await expect(dialog).toContainText("150%");
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("copy link copies the case study address", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/projects/receipt-verifier");
  await page.getByRole("button", { name: "Copy link" }).click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toMatch(/\/projects\/receipt-verifier$/);
});

test("a door opens a room that leads to the case study, and closes with Escape", async ({ page }) => {
  await page.goto("/");
  const doors = page.getByRole("button", { name: /^Door \d+:/ });
  await expect(doors).toHaveCount(slugs.length + 2);
  const door = page.getByRole("button", { name: /^Door \d+: OPSLY/ });
  await door.click();
  const room = page.getByRole("dialog");
  await expect(room.getByRole("heading", { name: "OPSLY" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(room).toBeHidden();
  await expect(door).toBeFocused();
  await door.click();
  await room.getByRole("link", { name: "Read the case study" }).click();
  await expect(page).toHaveURL(/\/projects\/opsly$/);
  await expect(page.locator("h1")).toHaveText("OPSLY");
  // The room locks page scrolling; leaving through its link must release it.
  expect(await page.evaluate(() => document.body.style.overflow)).toBe("");
});

test("the contact panel builds an email and closes", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Contact me" }).click();
  const panel = page.getByRole("dialog", { name: "Say hello" });
  await panel.getByLabel("Your Name").fill("A & B");
  const href = await panel.getByRole("link", { name: /Open Pre-filled Email/ }).getAttribute("href");
  expect(href).toMatch(/^mailto:akshat070906@gmail\.com\?subject=/);
  expect(href).toContain("A%20%26%20B");
  await page.keyboard.press("Escape");
  await expect(panel).toBeHidden();
});

test("the year counter follows the selected milestone", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /2022 Wheelchair/ }).click();
  await expect(page.getByRole("img", { name: "2022" })).toBeVisible();
  await expect(page.getByRole("heading", { name: /INSPIRE Award for/ })).toBeVisible();
});

test("five taps on the chai cup set off the surprise", async ({ page }) => {
  await page.goto("/now");
  const chai = page.getByRole("button", { name: /chai cup/ });
  for (let i = 0; i < 5; i++) await chai.click();
  await expect(page.getByText("Secret unlocked")).toBeVisible();
  await expect(page.locator(".doodle-fall")).toHaveCount(14);
  await page.getByRole("button", { name: "Dismiss secret note" }).press("Enter");
  await expect(page.getByText("Secret unlocked")).toBeHidden();
});

test("the phone menu opens, navigates and closes", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation menu" }).click();
  await page.getByRole("dialog", { name: "Mobile Navigation" }).getByRole("link", { name: "Toolbox" }).click();
  await expect(page.locator("h1")).toHaveText("Skills Workbench");
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("resume downloads and no page mentions a CGPA", async ({ page, request }) => {
  await page.goto("/");
  const href = await page.getByRole("link", { name: "Download resume" }).first().getAttribute("href");
  const res = await request.get(href!);
  expect(res.headers()["content-type"]).toContain("application/pdf");
  for (const path of ["/", "/experience", "/skills"]) {
    expect((await (await request.get(path)).text()).toLowerCase()).not.toContain("cgpa");
  }
});

test("security headers are set and pages run without policy errors", async ({ page, request }) => {
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && !m.text().includes("_vercel") && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  for (const path of ["/", "/projects/opsly", "/embed", "/contact", "/lab"]) await page.goto(path);
  expect(errors.filter((e) => !/404/.test(e))).toEqual([]);
  const headers = (await request.get("/")).headers();
  expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect((await request.get("/badge/opsly")).headers()["content-security-policy"]).toContain("default-src 'none'");
});

test("badges, contact card, feeds and security.txt respond", async ({ request }) => {
  const badge = await request.get("/badge/orange-taxi");
  expect(badge.headers()["content-type"]).toContain("image/svg+xml");
  expect(await badge.text()).toContain("PRE-LAUNCH");
  for (const odd of ["unknown", "constructor", "__proto__"]) {
    const res = await request.get(`/badge/${odd}`);
    expect(res.status(), odd).toBe(200);
    expect(await res.text()).not.toMatch(/undefined|function/);
  }
  expect(await (await request.get("/contact.vcf")).text()).toContain("END:VCARD");
  expect(await (await request.get("/.well-known/security.txt")).text()).toContain("Expires:");
  expect((await request.get("/projects/opsly/changelog/feed.xml")).headers()["content-type"]).toContain("atom");
  expect((await request.get("/projects/no-such-project")).status()).toBe(404);
});
