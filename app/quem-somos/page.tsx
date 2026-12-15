import Link from "next/link";
import Guia from "@/components/Guia";
import Image from "next/image";
export const metadata = { title: "Quem somos" };

export default function Pagina() {
  return (
    <Guia id="conteudo" tabIndex={-1} className="wrap">
      <Link href="/">← Início</Link>
      <div className="duas">
        <div>
          <h1>Quem somos</h1>
          <p>A Lacrei Saúde aproxima a comunidade LGBTQIAPN+ de profissionais de saúde que respeitam a diversidade de corpos, identidades e histórias.</p>
          <p>Este projeto de demonstração explora uma parte dessa experiência. Você pode buscar atendimento pelo que precisa hoje e conhecer o jeito de trabalhar de cada profissional em perfis fictícios.</p>
          <Link href="/nosso-proposito">Conheça nosso propósito →</Link>
        </div>
        <Image src={(process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/acolhimento.svg"} alt="" width={560} height={450} />
      </div>
    </Guia>
  );
}
