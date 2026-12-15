import userEvent from "@testing-library/user-event";
import { virtual } from "@guidepup/virtual-screen-reader";
import { cleanup, render } from "@testing-library/react";
import { expect, test } from "vitest";
import Providers from "@/lib/providers";
import Header from "@/components/Header";
import Busca from "@/components/Busca";

test("leitor virtual encontra navegação, filtros e o primeiro perfil em ordem", async () => {
  render(<Providers><Header /><main id="conteudo"><Busca /></main></Providers>);
  await virtual.start({ container: document.body });
  try {
    for (let i = 0; i < 120; i++) {
      await virtual.next();
      if ((await virtual.lastSpokenPhrase()).includes("Ver perfil de Camila")) break;
    }
    const leitura = (await virtual.spokenPhraseLog()).join(" ");
    expect(leitura).toMatch(/Pular para o conteúdo.*Ajuda.*Nome, cidade ou especialidade.*Atendimento.*Ver perfil de Camila/);
  } finally {
    await virtual.stop();
    cleanup();
  }
});

test("leitor virtual identifica a contagem e o diálogo do perfil filtrado", async () => {
  const { getByRole } = render(<Providers><Busca /></Providers>);
  const user = userEvent.setup();
  await user.type(getByRole("searchbox"), "camila");
  const resultado = getByRole("status");
  await virtual.start({ container: resultado });
  try {
    await virtual.next();
    await virtual.next();
    expect((await virtual.spokenPhraseLog()).join(" ")).toContain("1 perfil");
  } finally {
    await virtual.stop();
  }

  // O jsdom não abre diálogos modais. Expomos o conteúdo para verificar
  // a leitura do título e do botão. O foco é testado no navegador.
  const dialogo = document.querySelector("dialog")!;
  dialogo.open = true;
  expect(getByRole("dialog", { name: "Camila Moraes" })).toBe(dialogo);
  await virtual.start({ container: dialogo });
  try {
    for (let i = 0; i < 40; i++) {
      await virtual.next();
      if ((await virtual.lastSpokenPhrase()).includes("Fechar")) break;
    }
    expect((await virtual.spokenPhraseLog()).join(" ")).toMatch(/Camila Moraes.*Psicologia.*Fechar/);
  } finally {
    await virtual.stop();
    cleanup();
  }
});
