import Image from "next/image";
import Link from "next/link";
import Guia from "@/components/Guia";
import { Action } from "@/components/ui";

export default function NaoEncontrada() {
  return (
    <Guia className="wrap" id="conteudo" tabIndex={-1}>
      <div className="duas">
        <div>
          <strong>Erro 404</strong>
          <h1>Página não encontrada</h1>
          <p>O endereço pode ter mudado. Retome sua jornada de cuidado ou vá direto para a busca.</p>
          <Action href="/">Voltar ao início</Action>
          <p><Link href="/profissionais">Buscar profissionais →</Link></p>
        </div>
        <div style={{ background: "#014c37", borderRadius: "1.5rem", overflow: "hidden", paddingTop: "2rem" }}>
          <Image src={(process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/jornada.svg"}
            width={480} height={280} alt="" />
        </div>
      </div>
    </Guia>
  );
}
