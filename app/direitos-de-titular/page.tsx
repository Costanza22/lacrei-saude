import Link from "next/link";
import Guia from "@/components/Guia";

export const metadata = { title: "Direitos de titular" };

export default function Pagina() {
  return (
    <Guia id="conteudo" tabIndex={-1} className="wrap">
      <Link href="/">← Início</Link>
      <h1>Direitos de titular</h1>
      <div className="duas">
        <div>
          <h2>Controle seus favoritos</h2>
          <ol className="trilha">
            <li>Abra <Link href="/profissionais">Meu espaço de cuidado</Link> no navegador em que salvou os perfis.</li>
            <li>Use <strong>Limpar filtros</strong> e depois <strong>Só favoritos</strong> para conferir a lista completa.</li>
            <li>Desmarque o coração de cada perfil que deseja remover. A contagem diminui a cada remoção.</li>
          </ol>
        </div>
        <div className="destaque">
          <h2>Dados da plataforma oficial</h2>
          <p>Esta demonstração não acessa cadastros da Lacrei Saúde. Para tratar dos seus dados na plataforma, consulte o canal da instituição.</p>
          <a href="https://lacreisaude.com.br/direitos-de-titular/">Acessar direitos de titular no site oficial ↗</a>
        </div>
      </div>
    </Guia>
  );
}
