import Link from "next/link";
import Guia from "@/components/Guia";
import Duvidas from "@/components/Duvidas";
export const metadata = { title: "Dúvidas frequentes" };

export default function Pagina() {
  return (
    <Guia id="conteudo" tabIndex={-1} className="wrap">
      <Link href="/">← Início</Link>
      <div className="destaque">
        <h1>Como podemos ajudar?</h1>
        <p>Veja como fazer sua busca, comparar opções e conhecer os limites da demonstração.</p>
        <Link href="/profissionais">Ir para a busca →</Link>
      </div>
      <Duvidas />
      <Link href="/contato">Ainda tem dúvidas? Entre em contato →</Link>
    </Guia>
  );
}
