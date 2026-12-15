"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import styled from "styled-components";
import { ArrowRight, MessagesSquare, Apple, Stethoscope, Compass, Video, MapPin, Sparkles } from "lucide-react";
import { Action, Button, Quiet } from "@/components/ui";
import Duvidas from "@/components/Duvidas";
import { usePreferencias } from "@/lib/providers";
import { buscar } from "@/lib/busca";

const Jornada = styled.section`
  display: grid;
  margin-top: 2rem;
  border: 1px solid #c9e4dc;
  border-radius: 1.5rem;
  overflow: hidden;
  box-shadow: 0 8px 28px #014c370d;
  .poster { display: flex; flex-direction: column; background: #014c37; color: white; }
  .intro, .passo { padding: clamp(1.25rem,4vw,4rem); }
  .intro { padding-bottom: 0; }
  .intro p { max-width: 36ch; margin-block: 1rem; font-size: 1.125rem; }
  img { margin-top: auto; width: 100%; height: auto; }
  .passo { align-self: center; min-width: 0; }
  .marcador, .rodape { display: flex; align-items: center; gap: 1rem; flex-wrap: wrap; }
  .marcador { font-weight: 700; color: #007756; }
  .marcador::after { content: ""; flex: 1; height: .5rem; border-radius: 1rem;
    background: linear-gradient(to right,#018762 var(--progresso,50%),#d5ede5 0); }
  .final { --progresso: 100%; }
  h2 { color: #014c37; margin-block: 1rem 1.5rem; }
  label { display: flex; align-items: center; gap: 1rem; padding: 1rem;
    border: 1px solid #526d65; border-radius: .75rem; margin-bottom: .75rem; cursor: pointer; }
  label:has(:checked) { background: #effaf6; box-shadow: inset 0 0 0 1px #007756; border-color: #007756; }
  label:focus-within { outline: 3px solid #134e92; outline-offset: 3px; }
  label:hover { border-color: #014c37; background: #f3faf8; }
  label strong { color: #014c37; font-size: 1.125rem; }
  label span { min-width: 0; overflow-wrap: anywhere; }
  label small { color: #364f47; }
  @media(max-width: 26rem) {
    label { gap: .625rem; padding: .75rem; }
    .intro p { font-size: 1rem; }
    .rodape button { width: 100%; }
  }
  label svg { padding: .55rem; background: #d5ede5; border-radius: 50%; flex-shrink: 0; color: #014c37; }
  label[data-area] svg { background: var(--cor-area); }
  label:nth-child(4) svg { background: #ffe1d6; }
  small { display: block; font-size: .875rem; }
  input { margin-left: auto; width: 18px; height: 18px; accent-color: #007756; flex-shrink: 0; }
  .rodape { justify-content: space-between; margin-top: 1.5rem; }
  @media(max-width: 49.99rem) {
    img { max-height: 9rem; object-fit: cover; object-position: center 45%; }
  }
  @media(min-width: 50rem) { grid-template-columns: 40% 60%; }
`;

const etapas = [
  [
    ["Psicologia", "Quero conversar sobre como me sinto", MessagesSquare],
    ["Nutrição", "Quero cuidar da minha alimentação", Apple],
    ["Clínica geral", "Quero acompanhar minha saúde", Stethoscope],
    ["", "Quero conhecer as opções", Compass],
  ],
  [
    ["Online", "Por chamada de vídeo", Video],
    ["Presencial", "Em um consultório", MapPin],
    ["", "Posso escolher depois", Sparkles],
  ],
] as const;

export default function Home() {
  const { area, modo, setArea, setModo } = usePreferencias();
  const [final, setFinal] = useState(false);
  const titulo = useRef<HTMLHeadingElement>(null);
  const total = buscar("", area, modo).length;

  const ultimaEtapa = useRef(final);
  useLayoutEffect(() => {
    if (ultimaEtapa.current !== final) {
      titulo.current?.focus();
      ultimaEtapa.current = final;
    }
  }, [final]);

  function mudarEtapa() {
    setFinal(!final);
  }

  return (
    <main id="conteudo" tabIndex={-1}>
      <Jornada className="wrap">
        <div className="poster">
          <div className="intro">
            <h1>Minha jornada de cuidado</h1>
            <p>Olá! Vamos encontrar um atendimento que combine com você?</p>
            <p>A Lacrei Saúde aproxima pessoas LGBTQIAPN+ de profissionais que acolhem suas histórias.</p>
          </div>
          <Image src={(process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/jornada.svg"} width={480} height={280} alt="" loading="eager" />
        </div>
        <div className="passo">
          <div id="etapa" className={final ? "marcador final" : "marcador"}>Etapa {final ? 2 : 1} de 2</div>
          <h2 ref={titulo} tabIndex={-1} id="pergunta" aria-describedby="etapa">
            {final ? "Como prefere o atendimento?" : "Por onde quer começar?"}
          </h2>
          <div role="radiogroup" aria-labelledby="pergunta">
            {etapas[final ? 1 : 0].map(([valor, descricao, Icon], indice) => {
              const nome = valor || (final ? "Tanto faz" : "Todas as áreas");
              return (
                <label key={nome} data-area={final || !valor ? undefined : valor}>
                  <Icon aria-hidden size={42} />
                  <span><strong>{nome}</strong><small id={`descricao-${indice}`}>{descricao}</small></span>
                  <input type="radio" name={final ? "modo" : "area"} aria-label={nome} aria-describedby={`descricao-${indice}`}
                    checked={(final ? modo : area) === valor}
                    onChange={() => final ? setModo(valor) : setArea(valor)} />
                </label>
              );
            })}
          </div>
          <div className="rodape">
            {final ? <>
              <Quiet onClick={mudarEtapa}>Voltar</Quiet>
              <Action href="/profissionais">Ver {total === 1 ? "1 perfil" : `${total} perfis`} <ArrowRight aria-hidden /></Action>
            </> : <>
              <small>Sem cadastro</small>
              <Button onClick={mudarEtapa}>Continuar <ArrowRight aria-hidden /></Button>
            </>}
          </div>
        </div>
      </Jornada>
      <Duvidas />
    </main>
  );
}
