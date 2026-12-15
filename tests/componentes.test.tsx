import { afterEach, expect, test } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Providers from "@/lib/providers";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Busca from "@/components/Busca";
import Duvidas from "@/components/Duvidas";
import { Action } from "@/components/ui";

afterEach(cleanup);

test("a ação de busca preserva a semântica de link", () => {
  render(<Providers><Action href="/profissionais">Buscar</Action></Providers>);
  expect(screen.getByRole("link", { name: "Buscar" }).getAttribute("href")).toBe("/profissionais");
});

test("o cabeçalho oferece atalho de teclado antes da navegação", async () => {
  const user = userEvent.setup();
  render(<Providers><Header /></Providers>);
  await user.tab();
  expect(document.activeElement).toBe(screen.getByText("Pular para o conteúdo"));
  const nav = within(screen.getByRole("navigation", { name: "Principal" }));
  expect(nav.getByRole("link", { name: "Ajuda" }).getAttribute("href")).toBe("/duvidas-frequentes");
});

test("o rodapé volta para o início", () => {
  render(<Providers><Footer /></Providers>);
  expect(screen.getByRole("link", { name: "Lacrei Saúde" }).getAttribute("href")).toBe("/");
  const rotas = screen.getAllByRole("link").map(link => link.getAttribute("href"));
  expect(rotas).toEqual(expect.arrayContaining([
    "/contato", "/quem-somos", "/nosso-proposito", "/acessibilidade",
    "/profissionais", "/duvidas-frequentes", "/politica-de-privacidade",
    "/termos-de-uso", "/direitos-de-titular",
  ]));
  expect(screen.getByAltText("Lacrei Saúde").getAttribute("loading")).toBe("lazy");
});

test("a pergunta expande ao clicar", async () => {
  const user = userEvent.setup();
  render(<Providers><Duvidas /></Providers>);
  await user.tab();
  await user.click(screen.getByText("Como encontro um perfil?"));
  expect(screen.getByText("Como encontro um perfil?").closest("details")?.open).toBe(true);
});

test("a busca ignora acentos, combina filtros e permite recomeçar", async () => {
  const user = userEvent.setup();
  render(<Providers><Busca /></Providers>);
  await user.type(screen.getByRole("searchbox"), "sao paulo");
  expect(screen.getByRole("status").textContent).toBe("2 perfis");
  await user.selectOptions(screen.getByLabelText("Especialidade"), "Psicologia");
  expect(screen.getByRole("status").textContent).toBe("1 perfil");
  await user.selectOptions(screen.getByLabelText("Atendimento"), "Presencial");
  expect(screen.getByText(/Nenhum perfil/)).toBeTruthy();
  await user.click(screen.getByRole("button", { name: "Limpar filtros" }));
  expect(screen.getByRole("status").textContent).toBe("6 perfis");
});
