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
