import Link from "next/link";
import Guia from "@/components/Guia";
import { Search, Heart, Mail } from "lucide-react";
export const metadata = { title: "Política de privacidade" };

export default function Pagina() {
  return (
    <Guia id="conteudo" tabIndex={-1} className="wrap">
      <Link href="/">← Início</Link>
      <h1>Política de privacidade</h1>
      <p>Estas informações descrevem apenas o projeto demonstrativo hospedado no GitHub Pages.</p>
      <div className="blocos">
        <article><Search aria-hidden /><h2>Busca</h2><p>O navegador filtra seis perfis fictícios. A aplicação mantém as escolhas de especialidade e formato em memória até a página ser recarregada.</p></article>
        <article><Heart aria-hidden /><h2>Favoritos</h2><p>Ao tocar no coração, você salva o número do perfil neste navegador. Outras pessoas que usam o mesmo navegador podem ver sua lista.</p><Link href="/direitos-de-titular">Gerenciar favoritos →</Link></article>
        <article><Mail aria-hidden /><h2>Contato</h2><p>Os links de e-mail abrem seu aplicativo de mensagens. O envio depende da sua confirmação nesse aplicativo.</p></article>
      </div>
      <a href="https://lacreisaude.com.br/politica-de-privacidade/">Ler a política oficial no site da Lacrei Saúde ↗</a>
    </Guia>
  );
}
