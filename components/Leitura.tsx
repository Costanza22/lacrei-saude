"use client";

import { useEffect, useRef, useState } from "react";
import { Accessibility, X } from "lucide-react";
import styled from "styled-components";
import { Quiet } from "./ui";

const Painel = styled.dialog`
  width: min(92%,24rem);
  color: #014c37;
  padding: 1.25rem;
  border: 1px solid #007756;
  border-radius: 1rem;
  &::backdrop { background: #002c22aa; }
  h2 { font-size: 1.5rem; }
  div, label { display: flex; align-items: center; justify-content: space-between; gap: .5rem; }
  label { min-height: 48px; cursor: pointer; }
  input { width: 22px; height: 22px; accent-color: #007756; }
  button { min-width: 44px; min-height: 44px; }
  .escala { margin-block: .5rem; }
  .escala button { border-radius: .5rem; border: 1px solid #007756; font-weight: 700; }
  button:disabled { opacity: .6; cursor: default; }
`;

export default function Leitura() {
  const painel = useRef<HTMLDialogElement>(null);
  const [tamanho, definir] = useState(100);
  const [contraste, ativar] = useState(false);

  useEffect(() => {
    document.documentElement.style.fontSize = `${tamanho}%`;
    document.documentElement.classList.toggle("contraste", contraste);
    return () => {
      document.documentElement.style.removeProperty("font-size");
      document.documentElement.classList.remove("contraste");
    };
  }, [tamanho, contraste]);

  return (
    <>
      <button className="leitura" aria-label="Ajustes de leitura" aria-haspopup="dialog"
        onClick={() => painel.current?.showModal()}>
        <Accessibility aria-hidden size={24} /><span>Ajustes de leitura</span>
      </button>
      <Painel ref={painel} aria-labelledby="leitura">
        <div>
          <h2 id="leitura">Ajustes de leitura</h2>
          <button aria-label="Fechar ajustes" onClick={() => painel.current?.close()}><X aria-hidden /></button>
        </div>
        <p>Tamanho da fonte</p>
        <div className="escala">
          <button aria-label="Diminuir fonte" disabled={tamanho <= 90} onClick={() => definir(tamanho - 10)}>A−</button>
          <output aria-label="Tamanho da fonte">{tamanho}%</output>
          <button aria-label="Aumentar fonte" disabled={tamanho >= 130} onClick={() => definir(tamanho + 10)}>A+</button>
        </div>
        <label>Alto contraste<input type="checkbox" checked={contraste} onChange={e => ativar(e.target.checked)} /></label>
        <Quiet onClick={() => { definir(100); ativar(false); }}>Restaurar padrão</Quiet>
      </Painel>
    </>
  );
}
