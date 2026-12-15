"use client";

import { useId, useRef } from "react";
import styled from "styled-components";
import { Heart, MapPin, Stethoscope, X } from "lucide-react";
import type { Perfil } from "@/lib/busca";
import { Button, Dialogo, Quiet } from "./ui";

const Card = styled.article`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: .75rem;
  border: 1px solid #c9e4dc;
  border-radius: 1rem;
  padding: 1.5rem;
  background: linear-gradient(var(--cor-area) 5.5rem,white 5.5rem);
  box-shadow: 0 4px 14px #014c370d;
  &:focus-within { border-color: #007756; }
  svg { flex-shrink: 0; }
  h2 { margin-top: .75rem; color: #014c37; }
  .top span { background: white; }
  .top button { background: white; border-radius: 50%; }
  .top button:hover { color: #014c37; }
  h2 { font-size: 1.45rem; }
  small { font-size: .95rem; color: #475951; }
  p { display: flex; align-items: center; gap: .5rem; }
  span { background: #e3f6ef; color: #014c37; border-radius: 2rem; padding: .25rem .8rem; }
  > button { margin-top: auto; padding-inline: 1rem; border-radius: .5rem; border: 1px solid #007756; text-decoration: none; width: 100%; }
  > button:hover { background: #effaf6; }
  .top { flex-wrap: wrap; width: 100%; display: flex; align-items: center; gap: .75rem; }
  .top b { display: grid; place-items: center; width: 3rem; height: 3rem; border-radius: 50%; background: #014c37; color: white; }
  .top button { margin-left: auto; min-width: 44px; display: grid; place-items: center; }
  label:has(:disabled) { cursor: not-allowed; color: #526d65; }
  label { display: flex; gap: .5rem; align-items: center; min-height: 44px; cursor: pointer; }
  label input { margin: 0; width: 1.2rem; height: 1.2rem; accent-color: #007756; }
  dialog p { margin-block: 1rem; }
`;

type Props = {
  perfil: Perfil;
  salvo: boolean;
  alternar: () => void;
  selecionado: boolean;
  limite: boolean;
  comparar: () => void;
};

export function PerfilCard({ perfil, salvo, alternar, selecionado, limite, comparar }: Props) {
  const modal = useRef<HTMLDialogElement>(null);
  const titulo = useId();
  return (
    <Card data-area={perfil.area}>
      <div className="top">
        <b aria-hidden>{perfil.nome.split(" ").map(parte => parte[0]).join("")}</b>
        <span>{perfil.modo}</span>
        <Quiet aria-label={`Favoritar ${perfil.nome}`} aria-pressed={salvo} onClick={alternar}>
          <Heart aria-hidden fill={salvo ? "currentColor" : "none"} />
        </Quiet>
      </div>
      <h2>{perfil.nome}</h2>
      <small>{perfil.pronomes}</small>
      <ResumoPerfil perfil={perfil} />
      <Quiet aria-label={`Ver perfil de ${perfil.nome}`} onClick={() => modal.current?.showModal()}>
        Ver perfil
      </Quiet>
      <label>
        <input type="checkbox" checked={selecionado} disabled={limite && !selecionado}
          aria-label={`Comparar ${perfil.nome}`} onChange={comparar} />
        Comparar
      </label>
      <Dialogo ref={modal} aria-labelledby={titulo}>
        <h2 id={titulo}>{perfil.nome}</h2>
        <p>{perfil.area} · {perfil.modo} · {perfil.cidade}</p>
        <p>{perfil.bio}</p>
        <p>Perfil fictício para demonstração. Não há agendamento.</p>
        <Button onClick={() => modal.current?.close()}><X aria-hidden size={18}/>Fechar</Button>
      </Dialogo>
    </Card>
  );
}

export function ResumoPerfil({ perfil }: { perfil: Perfil }) {
  return (
    <>
      <p><Stethoscope size={18} aria-hidden />{perfil.area}</p>
      <p><MapPin size={18} aria-hidden />{perfil.cidade}</p>
      <p>{perfil.bio}</p>
    </>
  );
}
