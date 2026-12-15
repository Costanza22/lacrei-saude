import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, test } from "vitest";
import Providers from "@/lib/providers";
import Home from "@/app/page";
import Busca from "@/components/Busca";

afterEach(() => {
  cleanup();
  localStorage.removeItem("lacrei:perfis");
});

test("as escolhas da página inicial filtram a segunda página", async () => {
  const user = userEvent.setup();
  const view = render(<Providers><Home /></Providers>);
  await user.click(screen.getByLabelText("Nutrição"));
  await user.click(screen.getByRole("button", { name: "Continuar" }));
  await user.click(screen.getByLabelText("Online"));
  expect(screen.getByRole("link", { name: "Ver 1 perfil" }).getAttribute("href")).toBe("/profissionais");
  view.rerender(<Providers><Busca /></Providers>);
  expect(screen.getByRole("status").textContent).toBe("1 perfil");
  expect(screen.getByText("João Luz", { selector: "article > h2" })).toBeTruthy();
});

test("favoritos persistem e podem ser removidos", async () => {
  const user = userEvent.setup();
  const view = render(<Providers><Busca /></Providers>);
  await user.click(screen.getByRole("button", { name: "Favoritar Camila Moraes" }));
  view.unmount();
  render(<Providers><Busca /></Providers>);
  await user.click(screen.getByRole("button", { name: /Só favoritos/ }));
  expect(screen.getByRole("status").textContent).toBe("1 perfil");
  await user.click(screen.getByRole("button", { name: "Favoritar Camila Moraes", pressed: true }));
  expect(screen.getByRole("status").textContent).toBe("0 perfis");
});


test("a comparação preserva escolhas entre filtros e limita a dois perfis", async () => {
  const user = userEvent.setup();
  render(<Providers><Busca /></Providers>);
  const marcar = (nome: string) => screen.getByRole("checkbox", { name: "Comparar " + nome });
  await user.click(marcar("Camila Moraes"));
  await user.type(screen.getByRole("searchbox"), "recife");
  await user.click(marcar("Rafael Lima"));
  const painel = screen.getByRole("region", { name: "Comparação de profissionais" });
  expect(painel.textContent).toMatch(/Camila Moraes.*Rafael Lima/);
  expect(marcar("João Luz").hasAttribute("disabled")).toBe(true);
  await user.click(screen.getByRole("button", { name: "Remover Camila Moraes da comparação" }));
  expect(marcar("João Luz").hasAttribute("disabled")).toBe(false);
});
