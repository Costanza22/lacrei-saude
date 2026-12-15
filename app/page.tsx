"use client";

import Image from "next/image";
import styled from "styled-components";
import { ArrowRight, MessagesSquare, Apple, Stethoscope, LayoutGrid } from "lucide-react";
import { Action } from "@/components/ui";
import Duvidas from "@/components/Duvidas";
import { usePreferencias } from "@/lib/providers";
import { areas, buscar } from "@/lib/busca";

const Hero = styled.section`
  background: linear-gradient(#e3f6ef, #f6fcfa);
  padding-block: clamp(2rem, 4vw, 4rem);
  .wrap { display: grid; gap: 2rem; align-items: center; }
  h1 { color: #014c37; max-width: 18ch; }
  p { max-width: 42ch; margin-top: 1rem; font-size: 1.125rem; }
  img { display: block; width: min(100%, 20rem); height: auto; margin: 1rem auto 0; }
  .choices { background: white; padding: clamp(1rem,3vw,2rem); border-radius: 1.5rem; box-shadow: 0 8px 32px #014c3712; }
  fieldset { padding: 0; border: 0; min-width: 0; margin: 0 0 1.5rem; }
  legend { font-size: 1.125rem; font-weight: 700; margin-bottom: .75rem; }
  .options { display: grid; gap: .75rem; }
  label { display: flex; align-items: center; gap: .625rem; padding: .75rem;
    border: 1px solid #829d95; border-radius: .5rem; font-weight: 700; cursor: pointer; }
  input { accent-color: #007756; width: 1rem; height: 1rem; flex-shrink: 0; }
  label:has(:checked) { background: #effaf6; border-color: #007756; box-shadow: inset 0 0 0 1px #007756; color: #014c37; }
  label:hover { border-color: #007756; }
  svg { flex-shrink: 0; }
  label svg { color: #007756; margin-left: auto; }
  .modes { display: flex; gap: .5rem; flex-wrap: wrap; }
  a { width: 100%; flex-wrap: wrap; }
  @media(min-width: 35rem) { .options { grid-template-columns: 1fr 1fr; } }
  @media(min-width: 60rem) { .wrap { grid-template-columns: 4fr 5fr; gap: 3rem; } }
`;

const icons = [LayoutGrid, MessagesSquare, Apple, Stethoscope];

export default function Home() {
  const { area, modo, setArea, setModo } = usePreferencias();
  const total = buscar("", area, modo).length;
  return (
    <main id="conteudo" tabIndex={-1}>
      <Hero>
        <div className="wrap">
          <div>
            <h1>Como podemos cuidar de você hoje?</h1>
            <p>A Lacrei Saúde conecta pessoas LGBTQIAPN+ a profissionais que respeitam seu nome, seu corpo e sua história.</p>
            <Image src={(process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/acolhimento.svg"} width={560} height={450} alt="" loading="eager" />
          </div>
          <div className="choices">
            <fieldset>
              <legend>Qual especialidade você procura?</legend>
              <div className="options">
                {["", ...areas].map((item, i) => {
                  const Icon = icons[i] ?? LayoutGrid;
                  return <label key={item}>
                    <input type="radio" name="area" checked={area === item} onChange={() => setArea(item)} />
                    {item || "Todas"} <Icon aria-hidden size={24} />
                  </label>;
                })}
              </div>
            </fieldset>
            <fieldset>
              <legend>Como prefere o atendimento?</legend>
              <div className="modes">
                {["", "Online", "Presencial"].map(item => (
                  <label key={item}>
                    <input type="radio" name="modo" checked={modo === item} onChange={() => setModo(item)} />
                    {item || "Tanto faz"}
                  </label>
                ))}
              </div>
            </fieldset>
            <Action href="/profissionais">Ver {total === 1 ? "1 perfil" : `${total} perfis`} <ArrowRight size={21} aria-hidden /></Action>
          </div>
        </div>
      </Hero>
      <Duvidas />
    </main>
  );
}
