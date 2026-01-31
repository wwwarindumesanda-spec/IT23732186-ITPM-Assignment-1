const { expect } = require("@playwright/test");

module.exports = {
  async convertSinglish(page, singlishText) {
    const inputBox = page.getByPlaceholder("Input Your Singlish Text Here.");
    const outputBox = page
      .locator(".card")
      .filter({ hasText: "Sinhala" })
      .locator(".bg-slate-50");

    await inputBox.clear();
    await inputBox.fill(singlishText);
    await inputBox.press("Space");

    await expect(async () => {
      const text = await outputBox.textContent();
      expect(text.trim().length).toBeGreaterThan(0);
    }).toPass();

    return await outputBox.textContent();
  },
};