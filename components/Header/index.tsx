"use client";

import Image from "next/image";
import Link from "next/link";
import styled from "styled-components";
import { CircleHelp, UserRound } from "lucide-react";
import Leitura from "../Leitura";
import { Action } from "../ui";

const Bar = styled.header`
  background: linear-gradient(#f2fffb, #fff);
  .wrap, nav, a { display: flex; align-items: center; }
  .wrap { min-height: 6rem; justify-content: space-between; gap: .5rem; }
  nav { gap: clamp(.5rem, 3vw, 2rem); }
  a { font-weight: 800; text-decoration: none; min-height: 3rem; justify-content: center; }
  .brand { flex-shrink: 0; }
  picture, img { display: block; }
  .help { min-width: 44px; gap: .5rem; }
  .help:hover { text-decoration: underline; }
  .leitura { display: inline-flex; align-items: center; justify-content: center; gap: .5rem; min-width: 44px; min-height: 48px; color: #007756; font-weight: 800; }
  .leitura:hover { text-decoration: underline; }
  @media(max-width: 60rem) { .leitura span { display: none; } }
  @media(max-width: 45rem) {
    nav { gap: 4px; }
    .wrap { flex-wrap: wrap; padding-block: .5rem; }
    nav a:last-child { min-height: 48px; padding: 12px; }
    img { width: 134px; height: 16px; }
    span { display: none; }

  }
`;

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function Header() {
  return (
    <>
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <Bar id="topo" tabIndex={-1}>
        <div className="wrap">
          <Link className="brand" href="/">
            <picture>
              <source media="(max-width: 45rem)" srcSet={base + "/marca-mobile.svg"} />
              <Image src={base + "/marca.svg"} width={203} height={26}
                alt="Lacrei Saúde" unoptimized loading="eager" />
            </picture>
          </Link>
          <nav aria-label="Principal">
            <Leitura />
            <Link href="/duvidas-frequentes" aria-label="Ajuda" className="help">
              <CircleHelp aria-hidden size={22} /><span>Ajuda</span>
            </Link>
            <Action href="/profissionais" aria-label="Encontrar profissionais">
              <UserRound aria-hidden size={22} /><span>Encontrar profissionais</span>
            </Action>
          </nav>
        </div>
      </Bar>
    </>
  );
}
