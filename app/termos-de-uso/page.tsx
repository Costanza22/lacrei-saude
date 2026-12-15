import Link from "next/link";
import Guia from "@/components/Guia";

export const metadata = { title: "Termos de uso" };

export default function Pagina() {
  return (
    <Guia id="conteudo" tabIndex={-1} className="wrap">
      <Link href="/">← Início</Link>
      <div className="texto">
        <h1>Termos de uso</h1>
        <div className="destaque">Você está em um projeto demonstrativo do desafio de front-end da Lacrei Saúde.</div>
        <h2>O que você pode experimentar</h2>
        <p>Escolher uma especialidade, filtrar por cidade, salvar favoritos e comparar dois perfis fictícios. A ordem dos resultados segue a lista de exemplo.</p>
        <h2>Limites da demonstração</h2>
        <p>Não há agendamento, consulta, pagamento nem contato com os perfis exibidos. Evite digitar informações pessoais nos filtros.</p>
        <h2>Serviço oficial</h2>
        <p>As condições da plataforma da Lacrei Saúde estão nos <a href="https://lacreisaude.com.br/termos-de-uso/">termos de uso oficiais ↗</a>.</p>
        <Link href="/politica-de-privacidade">Como os dados são tratados →</Link>
      </div>
    </Guia>
  );
}
