"use client";

import Image from "next/image";
import Link from "next/link";
import styled from "styled-components";

const Base = styled.footer`
  border-top: 1px solid #b5ddd1;
  padding-block: 2rem;
  color: #344941;
  nav { display: flex; gap: 1.25rem; flex-wrap: wrap; align-items: center; }
  nav a { font-weight: 700; padding-block: .75rem; }
  nav a:first-child { font-size: 1.35rem; font-weight: 950; text-decoration: none; margin-right: auto; }
  p { font-size: .95rem; margin-top: 1rem; }
`;

export default function Footer() {
  return (
    <Base>
      <div className="wrap">
        <nav aria-label="Rodapé">
          <Link href="/">
            <Image src={(process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/marca-rodape.svg"}
              width={170} height={48} alt="Lacrei Saúde" loading="lazy" />
          </Link>
          <Link href="/profissionais">Profissionais</Link>
          <Link href="/#ajuda">Dúvidas frequentes</Link>
        </nav>
        <p>Projeto demonstrativo para o desafio de voluntariado da Lacrei Saúde. Os perfis são fictícios.</p>
      </div>
    </Base>
  );
}
