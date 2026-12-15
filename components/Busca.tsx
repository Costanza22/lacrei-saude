"use client";

import { useState } from "react";
import { usePreferencias } from "@/lib/providers";
import styled from "styled-components";
import Link from "next/link";
import { areas, buscar } from "@/lib/busca";
import { PerfilCard } from "./Perfil";
import { Quiet } from "./ui";

const Section = styled.section`
  padding-block: 2rem 4rem;
  h1 { margin-block: 1rem; }
  form, .grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr));
    gap: 1.25rem;
  }
  form { margin-top: 2rem; padding: 1.25rem; background: #effaf6; border-radius: 1rem; }
  label { font-weight: 700; }
  input, select {
    display: block;
    margin-top: .4rem;
    width: 100%;
    padding: .75rem;
    border: 1px solid #526d65;
    background: white;
    border-radius: .5rem;
    font-weight: 400;
  }
  .status { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; margin-block: 1rem; }
`;

export default function Busca() {
  const [termo, setTermo] = useState("");
  const { area, modo, setArea, setModo } = usePreferencias();
  const lista = buscar(termo, area, modo);

  function limpar() {
    setTermo("");
    setArea("");
    setModo("");
  }

  return (
    <Section className="wrap">
      <Link href="/">Voltar ao início</Link>
      <h1>Encontrar profissionais</h1>
      <p>Explore perfis fictícios. Esta demonstração não realiza agendamentos.</p>
      <form role="search" aria-label="Filtros de profissionais" onSubmit={e => e.preventDefault()}>
        <label>Nome, cidade ou especialidade
          <input type="search" placeholder="Ex. Curitiba" value={termo}
            onChange={e => setTermo(e.target.value)} />
        </label>
        <label>Especialidade
          <select value={area} onChange={e => setArea(e.target.value)}>
            <option value="">Todas</option>
            {areas.map(a => <option key={a}>{a}</option>)}
          </select>
        </label>
        <label>Atendimento
          <select value={modo} onChange={e => setModo(e.target.value)}>
            <option value="">Todos</option>
            <option>Online</option>
            <option>Presencial</option>
          </select>
        </label>
      </form>
      <div className="status">
        <strong role="status">{lista.length === 1 ? "1 perfil" : `${lista.length} perfis`}</strong>
        <Quiet onClick={limpar}>Limpar filtros</Quiet>
      </div>
      {lista.length === 0 && <p>Nenhum perfil encontrado. Tente outra cidade ou remova um filtro.</p>}
      <div className="grid">
        {lista.map(p => <PerfilCard key={p.id} perfil={p} />)}
      </div>
    </Section>
  );
}

