import Link from "next/link";
import Guia from "@/components/Guia";

export const metadata = { title: "Acessibilidade" };

export default function Pagina() {
  return (
    <Guia id="conteudo" tabIndex={-1} className="wrap">
      <Link href="/">← Início</Link>
      <div className="duas">
        <div>
          <h1>Acessibilidade</h1>
          <p>Experimente percorrer a jornada só com o teclado. O contorno azul mostra onde está o foco.</p>
          <Link href="/contato">Relatar uma barreira de acesso →</Link>
        </div>
        <div className="destaque">
          <h2>Guia de teclas</h2>
          <p><kbd>Tab</kbd> avança. No primeiro foco, use o atalho para pular ao conteúdo.</p>
          <p><kbd>Shift</kbd> + <kbd>Tab</kbd> volta ao item anterior.</p>
          <p><kbd>←</kbd> e <kbd>→</kbd> mudam a resposta em cada etapa.</p>
          <p><kbd>Espaço</kbd> marca um perfil para comparar.</p>
          <p><kbd>Esc</kbd> fecha os detalhes do perfil.</p>
        </div>
      </div>
      <h2>Com leitor de tela</h2>
      <p>Na busca, a contagem de resultados é anunciada quando os filtros mudam. Ao abrir um perfil, o foco vai para o diálogo e volta ao botão de origem ao fechar.</p>
    </Guia>
  );
}
