/*
 * Génère les PDF du CV à partir de la page /cv (mise en page d’impression).
 * Usage : lancer le site (npm run build && npm start), puis
 *   npm run cv:pdf            (site sur http://localhost:3000)
 *   npm run cv:pdf -- http://localhost:3100
 * Nécessite Playwright (npx playwright install chromium la première fois).
 */
const { chromium } = require("playwright");
const path = require("path");

const base = process.argv[2] || "http://localhost:3000";
const out = path.join(__dirname, "..", "public", "documents");
const files = { fr: "Hamza_Benmessaoud_CV.pdf", en: "Hamza_Benmessaoud_CV_EN.pdf" };

(async () => {
  const browser = await chromium.launch();
  for (const lang of ["fr", "en"]) {
    const context = await browser.newContext();
    await context.addInitScript((l) => localStorage.setItem("lang", l), lang);
    const page = await context.newPage();
    await page.goto(`${base}/cv`, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.emulateMedia({ media: "print" });
    await page.pdf({
      path: path.join(out, files[lang]),
      format: "Letter",
      printBackground: true,
      preferCSSPageSize: true,
    });
    console.log("ok", files[lang]);
    await context.close();
  }
  await browser.close();
})();
