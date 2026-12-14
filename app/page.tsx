"use client";

import Image from "next/image";
import styled from "styled-components";
import { ArrowRight } from "lucide-react";
import { Action } from "@/components/ui";
import Duvidas from "@/components/Duvidas";

const Hero = styled.section`
  background: linear-gradient(115deg,#f5fcfa,#e3f6ef);
  .wrap {
    padding-block: clamp(2.5rem,5vw,5rem);
    display: grid;
    align-items: center;
    gap: 2rem;
    @media(min-width: 50rem) { grid-template-columns: 1fr 1fr; }
  }
  h1 { max-width: 17ch; color: ${({theme}) => theme.colors.primaryDark}; }
  h1::after { display: block; content: ""; width: 5rem; height: .3rem; background: #018762; margin-top: 1.4rem; }
  p { max-width: 43ch; margin-block: 1.5rem 2rem; font-size: 1.2rem; color: #364f47; }
  img { width: 100%; height: auto; max-width: 34rem; justify-self: center; }
`;

export default function Home() {
  return (
    <main id="conteudo" tabIndex={-1}>
      <Hero>
        <div className="wrap">
          <div>
            <h1>Cuidado que respeita quem você é</h1>
            <p>A Lacrei Saúde aproxima a comunidade LGBTQIAPN+ de profissionais que acolhem sua identidade. Explore a busca por especialidade, cidade ou forma de atendimento.</p>
            <Action href="/profissionais">Encontrar profissionais <ArrowRight size={21} aria-hidden /></Action>
          </div>
          <Image src={(process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/acolhimento.svg"} width={560} height={450} alt="" loading="eager" />
        </div>
      </Hero>
      <Duvidas />
    </main>
  );
}

