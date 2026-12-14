"use client";

import Link from "next/link";
import styled from "styled-components";
import { CircleHelp, UserRound } from "lucide-react";
import { Action } from "../ui";

const Bar = styled.header`
  background: linear-gradient(#effbf8, #fff);
  .wrap, nav, a { display: flex; align-items: center; }
  .wrap { min-height: 6rem; justify-content: space-between; gap: .5rem; }
  nav { gap: clamp(.5rem, 3vw, 2rem); }
  a { font-weight: 800; text-decoration: none; min-height: 3rem; justify-content: center; }
  .brand { font-size: clamp(1.18rem, 4vw, 1.6rem); font-weight: 950; letter-spacing: -.04em; }
  .help { min-width: 44px; gap: .5rem; }
  .help:hover { text-decoration: underline; }
  @media(max-width: 45rem) {
    span { display: none; }
    nav a:last-child { padding: .75rem; }
  }
`;

export default function Header() {
  return (
    <>
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <Bar>
        <div className="wrap">
          <Link className="brand" href="/">Lacrei Saúde</Link>
          <nav aria-label="Principal">
            <Link href="/#ajuda" aria-label="Ajuda" className="help">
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
