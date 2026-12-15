import AxeBuilder from "@axe-core/playwright";
import { test, expect, type Page } from "@playwright/test";

async function auditar(page: Page) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(violations.map(v => ({ regra: v.id, alvos: v.nodes.map(n => n.target) }))).toEqual([]);
}

const rotas = ["./", "profissionais/", "acessibilidade/", "contato/", "quem-somos/",
  "nosso-proposito/", "duvidas-frequentes/", "termos-de-uso/", "politica-de-privacidade/",
  "direitos-de-titular/", "rota-inexistente/"];

for (const rota of rotas) {
  test(`acessibilidade e largura em 320 px — ${rota}`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 740 });
    const resposta = await page.goto(rota);
    expect(resposta?.status()).toBe(rota === "rota-inexistente/" ? 404 : 200);
    await expect(page.getByRole("main")).toBeVisible();
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await auditar(page);
  });
}

test("teclado, salto ao conteúdo e foco nas etapas", async ({ page }) => {
  await page.goto("./");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Pular para o conteúdo" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();
  await page.keyboard.press("Tab");
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("radio", { name: "Psicologia" })).toBeChecked();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { name: "Como prefere o atendimento?" })).toBeFocused();
  await auditar(page);
});

test("diálogos, alto contraste, ampliação e comparação", async ({ page }) => {
  await page.goto("profissionais/");
  await page.getByRole("button", { name: "Ajustes de leitura" }).click();
  await page.getByLabel("Alto contraste").check();
  for (let i = 0; i < 3; i++) await page.getByRole("button", { name: "Aumentar fonte" }).click();
  await auditar(page);
  await page.keyboard.press("Escape");
  for (const nome of ["Camila Moraes", "Marina Reis"]) await page.getByLabel("Comparar " + nome).check();
  await auditar(page);
  await page.getByRole("button", { name: "Ver perfil de Camila Moraes" }).click();
  await expect(page.getByRole("dialog", { name: "Camila Moraes" })).toBeVisible();
  await auditar(page);
});
