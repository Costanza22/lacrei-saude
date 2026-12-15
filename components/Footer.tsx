"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronUp, Mail, Sprout, HeartPulse, ShieldCheck } from "lucide-react";
import styled from "styled-components";

const Base = styled.footer`
  color: #014c37;
  background: #effaf6;
  border-top: .375rem solid #4fb494;
  .marca { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1rem; margin-bottom: 1.5rem; }
  nav strong { display: flex; gap: .6rem; align-items: center; }
  nav strong svg { color: #007756; }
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



export default function Footer() {
  return (
    <Base>
      <div className="wrap">
        <div className="marca">
            <Link prefetch={false} href="/">
              <Image src={(process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/marca-rodape.svg"}
                width={170} height={48} alt="Lacrei Saúde" loading="lazy" />
            </Link>
            <Link className="contact" href="/contato">
              <Mail size={20} aria-hidden /> Contato
            </Link>
        </div>
        <nav aria-label="Rodapé">
          <div>
            <strong><Sprout aria-hidden />Lacrei Saúde</strong>
            <Link prefetch={false} href="/quem-somos">Quem somos</Link>
            <Link prefetch={false} href="/nosso-proposito">Nosso propósito</Link>
            <Link prefetch={false} href="/acessibilidade">Acessibilidade</Link>
          </div>
          <div>
            <strong><HeartPulse aria-hidden />Saúde</strong>
            <Link prefetch={false} href="/profissionais">Encontrar profissionais</Link>
            <Link prefetch={false} href="/duvidas-frequentes">Dúvidas frequentes</Link>
          </div>
          <div>
            <strong><ShieldCheck aria-hidden />Segurança e privacidade</strong>
            <Link prefetch={false} href="/politica-de-privacidade">Política de privacidade</Link>
            <Link prefetch={false} href="/termos-de-uso">Termos de uso</Link>
            <Link prefetch={false} href="/direitos-de-titular">Direitos de titular</Link>
          </div>
        </nav>
        <div className="note">
          <p>Projeto demonstrativo para o desafio da Lacrei Saúde. Os perfis são fictícios e não há agendamentos.</p>
          <a className="top" href="#topo" aria-label="Voltar ao topo"><ChevronUp aria-hidden /></a>
        </div>
      </div>
    </Base>
  );
}
