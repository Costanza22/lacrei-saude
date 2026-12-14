"use client";

import { useId, useRef } from "react";
import styled from "styled-components";
import { MapPin, Stethoscope, X } from "lucide-react";
import type { Perfil } from "@/lib/busca";
import { Button, Quiet } from "./ui";

const Card = styled.article`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: .75rem;
  border: 1px solid #c9e4dc;
  border-radius: 1rem;
  padding: 1.5rem;
  background: white;
  h2 { font-size: 1.45rem; }
  small { font-size: .95rem; color: #475951; }
  p { display: flex; align-items: center; gap: .5rem; }
  span { background: #e3f6ef; color: #014c37; border-radius: 2rem; padding: .25rem .8rem; }
  button { margin-top: auto; }
  dialog {
    width: min(92%, 28rem);
    padding: 2rem;
    border: none;
    border-radius: 1rem;
    color: inherit;
    &::backdrop { background: #06281ecc; }
    p { margin-block: 1rem; }
  }
`;

export function PerfilCard({ perfil }: { perfil: Perfil }) {
  const modal = useRef<HTMLDialogElement>(null);
  const titulo = useId();
  return (
    <Card>
      <span>{perfil.modo}</span>
      <h2>{perfil.nome}</h2>
      <small>{perfil.pronomes}</small>
      <p><Stethoscope size={18} aria-hidden />{perfil.area}</p>
      <p><MapPin size={18} aria-hidden />{perfil.cidade}</p>
      <Quiet aria-label={`Ver perfil de ${perfil.nome}`} onClick={() => modal.current?.showModal()}>
        Ver perfil
      </Quiet>
      <dialog ref={modal} aria-labelledby={titulo}>
        <h2 id={titulo}>{perfil.nome}</h2>
        <p>{perfil.area} · {perfil.modo} · {perfil.cidade}</p>
        <p>{perfil.bio}</p>
        <p>Perfil fictício para demonstração. Não há agendamento.</p>
        <Button onClick={() => modal.current?.close()}><X aria-hidden size={18}/>Fechar</Button>
      </dialog>
    </Card>
  );
}
