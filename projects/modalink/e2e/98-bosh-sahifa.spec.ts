import { mkdirSync } from "node:fs";
import { randomUUID } from "node:crypto";
import { expect, type Page, test } from "@playwright/test";
import { signIn } from "./helpers";

/**
 * "/" = landing for guests, home dashboard for members (docs/bosh-sahifa/TUZILMA.md).
 * Screenshots for the docs with BOSH_SCREENS=1.
 */
const DIR = "docs/bosh-sahifa";
async function shoot(page: Page, name: string) {
  if (!process.env.BOSH_SCREENS) return;
  mkdirSync(DIR, { recursive: true });
  await page.waitForTimeout(900);
  await page.screenshot({ path: `${DIR}/${name}-1440.png`, fullPage: true });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(600);
  await page.screenshot({ path: `${DIR}/${name}-390.png` });
  await page.setViewportSize({ width: 1440, height: 900 });
}

test("guest sees the landing, not the dashboard", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Qanday ishlaydi?" })).toBeVisible();
  await expect(page.getByTestId("home-designer")).toHaveCount(0);
});

test("designer home dashboard", async ({ page }) => {
  await page.goto("/kirish?rol=dizayner");
  await page.getByLabel("Email").fill("shahzoda-a@seed.modalink.local");
  await page.getByRole("button", { name: "Kirish", exact: true }).last().click();
  const home = page.getByTestId("home-designer");
  await expect(home).toBeVisible();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByText("Qanday ishlaydi?")).toHaveCount(0);
  await expect(home.getByRole("heading", { name: "Yangiliklar", exact: true })).toBeVisible();
  await expect(home.getByRole("heading", { name: "Portfolio", exact: true })).toBeVisible();
  await expect(home.getByRole("link", { name: "Ish yuklash" })).toHaveAttribute("href", "/profil/ishlar?usul=qolda");
  await expect(home.getByRole("button", { name: "Yangi eskiz" })).toBeVisible();
  await expect(home.getByRole("heading", { name: /takliflar/i })).toHaveCount(0);
  await shoot(page, "dizayner");
});

test("new designer opens the shared dashboard, uploads, edits and publishes without AI", async ({ page, browser }) => {
  const handle = `home-${randomUUID().slice(0, 8)}`;
  await page.goto("/kirish?rol=dizayner");
  await page.getByLabel("Email").fill(`${handle}@e2e.test`);
  await page.getByRole("button", { name: "Kirish", exact: true }).last().click();
  await page.getByLabel("Ism va familiya").fill("Dashboard Designer");
  await page.getByLabel(/handle/).fill(handle);
  await page.getByRole("button", { name: "Profilni saqlash" }).click();
  const home = page.getByTestId("home-designer");
  await expect(home.getByRole("heading", { name: /Hali qoralama/ })).toBeVisible();
  await expect(home.getByRole("heading", { name: "Portfolio hali bo‘sh" })).toBeVisible();
  await expect(page).toHaveURL(/\/$/);
  await home.getByRole("link", { name: "Ish yuklash" }).click();
  await page.getByLabel("Ish nomi").fill("Qo‘lda yuklangan atlas");
  await page.getByLabel("Tavsif").fill("Yozgi libos uchun tayyorlangan ish.");
  await page.getByLabel("Ish rasmi").setInputFiles("public/demo/sketch.png");
  await page.getByRole("button", { name: "Portfolioga nashr qilish" }).click();
  await expect(page).toHaveURL(/\/w\//);
  const url = page.url();
  await page.getByRole("link", { name: "Ishni tahrirlash" }).click();
  await page.getByLabel("Ish nomi").fill("Yozgi atlas portfoliosi");
  await page.getByRole("button", { name: "Saqlash", exact: true }).click();
  await expect(page).toHaveURL(url);
  await expect(page.getByRole("heading", { name: "Yozgi atlas portfoliosi" })).toBeVisible();
  await page.goto("/");
  await expect(home.getByRole("link", { name: /Yozgi atlas portfoliosi/ })).toBeVisible();

  const guest = await browser.newPage({ baseURL: new URL(page.url()).origin });
  try {
    await guest.goto(`/d/${handle}?tab=ishlar`);
    await expect(guest.getByRole("link", { name: /Yozgi atlas portfoliosi/ }).first()).toBeVisible();
    await guest.goto(url);
    await expect(guest.getByText("Yozgi libos uchun tayyorlangan ish.")).toBeVisible();
    await expect(guest.getByRole("link", { name: "Ishni tahrirlash" })).toHaveCount(0);
  } finally {
    await guest.close();
  }

  const first = await page.request.post("/api/works", { data: { title: "Birinchi qoralama" } });
  await expect(first).toBeOK();
  const second = await page.request.post("/api/works", { data: { title: "Oxirgi qoralama" } });
  await expect(second).toBeOK();
  const { work } = await second.json();
  await page.reload();
  await expect(home.getByRole("link", { name: "Davom etish" })).toHaveAttribute("href", `/studio/${work.id}`);
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(home.getByRole("link", { name: /Portfolio Nashr etilgan ishlar/ })).toHaveAttribute("href", `/d/${handle}?tab=ishlar`);
  await page.getByRole("button", { name: "Yana", exact: true }).click();
  await expect(page.getByRole("dialog").getByRole("link", { name: "Hamjamiyat" })).toBeVisible();
  await expect(page.getByRole("dialog").getByRole("link", { name: "Takliflar" })).toBeVisible();
});

test("designer dashboard opens the unread inbox and the updated application", async ({ page, browser, baseURL }) => {
  const business = await browser.newPage({ baseURL });
  try {
    await signIn(page, "otabek-s@seed.modalink.local", "designer", "/");
    const designer = await page.request.get("/api/page-data/designer?handle=otabek-s");
    await expect(designer).toBeOK();
    const { data: { profile } } = await designer.json();
    await signIn(business, "atlas-moda@seed.modalink.local", "business", "/takliflar");
    const offers = await business.request.get("/api/page-data/offers");
    await expect(offers).toBeOK();
    const { data } = await offers.json();
    const offer = data.offers.find((item: { type: string }) => item.type === "freelance");
    const response = await business.request.get(`/api/page-data/offer?id=${offer.id}`);
    await expect(response).toBeOK();
    const { data: detail } = await response.json();
    const reply = detail.responses.find((item: { application: { designer_id: string } }) => item.application.designer_id === profile.id);
    const changed = await business.request.patch(`/api/applications/${reply.application.id}`, { data: { stage: "interview" } });
    await expect(changed).toBeOK();

    const opened = await business.request.post("/api/conversations", { data: { kind: "direct", to_profile_id: profile.id, text: "Birinchi xabar" } });
    await expect(opened).toBeOK();
    const { conversation } = await opened.json();
    await page.reload();
    const home = page.getByTestId("home-designer");
    await expect(home.getByRole("link", { name: /1 ta o'qilmagan xabar/ })).toHaveAttribute("href", `/xabarlar/${conversation.id}`);
    const message = await business.request.post(`/api/conversations/${conversation.id}/messages`, { data: { body: "Ikkinchi xabar" } });
    await expect(message).toBeOK();
    await page.reload();
    await home.getByRole("link", { name: /2 ta o'qilmagan xabar/ }).click();
    await expect(page).toHaveURL(/\/xabarlar\?filtr=oqilmagan/);
    await expect(page.getByRole("link", { name: /O'qilmaganlar/ })).toHaveAttribute("aria-current", "page");
    await expect(page.getByRole("list", { name: "Suhbatlar" }).getByRole("link")).toHaveCount(1);
    await page.goto("/");
    await home.getByRole("link", { name: /Arizada yangilik/ }).click();
    await expect(page).toHaveURL(new RegExp(`/takliflar/${offer.id}/?#my-application$`));
    await expect(page.getByTestId("my-application")).toContainText("Suhbat");
  } finally {
    await business.close();
  }
});

test("business home dashboard", async ({ page }) => {
  await signIn(page, "atlas-moda@seed.modalink.local", "business", "/takliflar");
  await page.goto("/");
  const home = page.getByTestId("home-business");
  await expect(home).toBeVisible();
  await expect(page.locator('[data-shell="topbar"]').getByRole("search")).toHaveCount(0);
  for (const h of ["Faol takliflaringiz", "Siz uchun dizaynerlar", "Yangi javoblar", "Yarmarka va tanlovlar"]) await expect(home.getByRole("heading", { name: h, exact: true })).toBeVisible();
  await expect(home.getByRole("link", { name: /AI bilan taklif yozish/ })).toHaveAttribute("href", "/takliflar/yangi");
  await shoot(page, "biznes");
});

test("topbar search is absent on Home and Studio and available in Katalog", async ({ page }) => {
  const session = await page.request.post("/api/auth/local", { data: { email: "shahzoda-a@seed.modalink.local" } });
  await expect(session).toBeOK();
  const topbar = page.locator('[data-shell="topbar"]');
  const search = topbar.getByRole("search");

  await page.goto("/studio");
  await expect(topbar.getByRole("button", { name: "Mening profilim" })).toBeVisible();
  await expect(search).toHaveCount(0);

  await page.goto("/");
  await expect(page.getByTestId("home-designer")).toBeVisible();
  await expect(search).toHaveCount(0);

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/studio/goya");
  await expect(topbar.getByRole("button", { name: "Mening profilim" })).toBeVisible();
  await expect(search).toHaveCount(0);

  await page.goto("/katalog");
  await expect(search.getByRole("textbox", { name: "AI qidiruv" })).toBeVisible();
});
