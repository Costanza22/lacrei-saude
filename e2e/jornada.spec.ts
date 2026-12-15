import { test, expect } from "@playwright/test";

test("ajustes no celular, navegação e restauração", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto("./");
  const abrir = page.getByRole("button", { name: "Ajustes de leitura" });
  await abrir.click();
  const aumentar = page.getByRole("button", { name: "Aumentar fonte" });
  for (let i = 0; i < 3; i++) await aumentar.click();
  await expect(page.getByText("130%")).toBeVisible();
  await page.getByLabel("Alto contraste").check();
  await page.keyboard.press("Escape");
  await expect(abrir).toBeFocused();
  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(8, 8, 8)");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.getByRole("banner").getByRole("link", { name: "Ajuda" }).click();
  await expect(page.getByRole("heading", { name: "Como podemos ajudar?" })).toBeVisible();
  await abrir.click();
  await expect(page.getByLabel("Alto contraste")).toBeChecked();
  await page.getByRole("button", { name: "Restaurar padrão" }).click();
  await expect(page.getByLabel("Alto contraste")).not.toBeChecked();
  await expect(page.getByText("100%")).toBeVisible();
});

test("da escolha ao perfil, favoritos e comparação", async ({ page }) => {
  await page.goto("./");
  await page.getByRole("radio", { name: "Psicologia" }).check();
  await page.getByRole("button", { name: "Continuar" }).click();
  await expect(page.getByRole("heading", { name: "Como prefere o atendimento?" })).toBeFocused();
  await page.getByRole("link", { name: "Ver 2 perfis" }).press("Enter");
  await expect(page).toHaveURL(/\/profissionais\/$/);
  await expect(page.getByRole("article")).toHaveCount(2);
  await page.getByRole("button", { name: "Favoritar Camila Moraes" }).click();
  for (const nome of ["Camila Moraes", "Marina Reis"]) await page.getByLabel("Comparar " + nome).check();
  await expect(page.getByText("Comparar perfis (2 de 2)")).toBeVisible();
  const perfil = page.getByRole("button", { name: "Ver perfil de Camila Moraes" });
  await perfil.click();
  await expect(page.getByRole("dialog", { name: "Camila Moraes" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(perfil).toBeFocused();
  await page.reload();
  await page.getByRole("button", { name: "Só favoritos (1)" }).click();
  await expect(page.getByRole("article")).toHaveCount(1);
});

test("endereço inexistente responde 404 e permite voltar", async ({ page }) => {
  const resposta = await page.goto("endereco-inexistente/");
  expect(resposta?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Página não encontrada" })).toBeVisible();
  await page.getByRole("link", { name: "Voltar ao início" }).click();
  await expect(page.getByRole("heading", { name: "Minha jornada de cuidado" })).toBeVisible();
});
