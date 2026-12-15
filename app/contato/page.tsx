import Link from "next/link";
import Guia from "@/components/Guia";
import { Mail } from "lucide-react";
export const metadata = { title: "Contato" };

export default function Pagina() {
  return (
    <Guia id="conteudo" tabIndex={-1} className="wrap">
      <Link href="/">← Início</Link>
      <div className="duas">
        <div>
          <h1>Contato</h1>
          <p>Para falar com a equipe da Lacrei Saúde, abra seu aplicativo de e-mail ou use o endereço abaixo.</p>
          <a href="mailto:contato@lacreisaude.com.br">contato@lacreisaude.com.br</a>
          <p>Você pode revisar a mensagem antes de enviar. Evite incluir documentos ou informações de saúde.</p>
        </div>
        <div className="destaque">
          <Mail aria-hidden size={40} />
          <h2>Qual é o assunto?</h2>
          <p><a href="mailto:contato@lacreisaude.com.br?subject=Acessibilidade">Informar dificuldade de acesso</a></p>
          <p><a href="mailto:contato@lacreisaude.com.br?subject=Privacidade">Perguntar sobre privacidade</a></p>
          <Link href="/duvidas-frequentes">Consultar dúvidas frequentes →</Link>
        </div>
      </div>
    </Guia>
  );
}
