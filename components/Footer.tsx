"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronUp, Mail } from "lucide-react";
import styled from "styled-components";

const Base = styled.footer`
  color: #252525;
  padding-block: 2rem;
  font-size: 0.95rem;
  nav {
    border-block: 1px solid #b5ddd1;
    padding-block: 2rem;
    display: grid;
    gap: 1.5rem;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 13rem), 1fr));
  }
  nav div { display: flex; flex-direction: column; align-items: flex-start; }
  img { display: block; }
  strong { font-size: 1rem; margin-bottom: .5rem; }
  a {
    display: inline-flex;
    gap: .5rem;
    align-items: center;
    min-height: 44px;
    color: inherit;
    text-decoration: none;
  }
  a:hover { text-decoration: underline; color: #007756; }
  .contact { color: #007756; margin-top: .75rem; }
  .note { display: flex; gap: 1rem; align-items: center; justify-content: space-between; margin-top: 1.5rem; }
  .top {
    color: #007756;
    border: 1px solid currentColor;
    border-radius: .5rem;
    justify-content: center;
    min-width: 3rem;
    min-height: 3rem;
    box-shadow: 0 3px 8px #014c3721;
  }
  .top:hover { background: #e3f6ef; }
`;

const site = "https://lacreisaude.com.br";

export default function Footer() {
  return (
    <Base>
      <div className="wrap">
        <nav aria-label="Rodapé">
          <div>
            <Link href="/">
              <Image src={(process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/marca-rodape.svg"}
                width={170} height={48} alt="Lacrei Saúde" loading="lazy" />
            </Link>
            <a className="contact" href="mailto:contato@lacreisaude.com.br">
              <Mail size={20} aria-hidden /> Contato
            </a>
          </div>
          <div>
            <strong>Lacrei Saúde</strong>
            <a href={site + "/quem-somos/"}>Quem somos</a>
            <a href={site + "/quem-somos/#proposito"}>Nosso propósito</a>
            <a href={site + "/acessibilidade/"}>Acessibilidade</a>
          </div>
          <div>
            <strong>Saúde</strong>
            <Link href="/profissionais">Encontrar profissionais</Link>
            <Link href="/#ajuda">Dúvidas frequentes</Link>
          </div>
          <div>
            <strong>Segurança e privacidade</strong>
            <a href={site + "/politica-de-privacidade/"}>Política de privacidade</a>
            <a href={site + "/termos-de-uso/"}>Termos de uso</a>
            <a href={site + "/direitos-de-titular/"}>Direitos de titular</a>
          </div>
        </nav>
        <div className="note">
          <p>Projeto demonstrativo para o desafio da Lacrei Saúde. Os perfis são fictícios e os links institucionais levam ao site oficial.</p>
          <a className="top" href="#topo" aria-label="Voltar ao topo"><ChevronUp aria-hidden /></a>
        </div>
      </div>
    </Base>
  );
}
