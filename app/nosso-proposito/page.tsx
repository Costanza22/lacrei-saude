import Link from "next/link";
import Guia from "@/components/Guia";
import { Compass, Heart, MessagesSquare } from "lucide-react";
export const metadata = { title: "Nosso propósito" };

export default function Pagina() {
  return (
    <Guia id="conteudo" tabIndex={-1} className="wrap">
      <Link href="/">← Início</Link>
      <h1>Nosso propósito</h1>
      <p>Como tornar a busca por cuidado mais acolhedora para pessoas LGBTQIAPN+? A jornada parte de três escolhas.</p>
      <div className="blocos">
        <article><MessagesSquare aria-hidden size={36} /><h2>Ouvir primeiro</h2><p>Você pode começar pelo que sente ou explorar todas as áreas antes de decidir.</p></article>
        <article><Heart aria-hidden size={36} /><h2>Respeitar identidades</h2><p>Os cartões apresentam os pronomes de cada profissional. Para explorar, você não precisa declarar sua identidade.</p></article>
        <article><Compass aria-hidden size={36} /><h2>Dar autonomia</h2><p>Compare duas abordagens, salve perfis e mude de ideia sem precisar fazer um cadastro.</p></article>
      </div>
      <Link href="/profissionais">Explorar profissionais →</Link>
    </Guia>
  );
}
