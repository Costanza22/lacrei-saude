"use client";

import { useEffect, useState } from "react";
import { usePreferencias } from "@/lib/providers";
import styled from "styled-components";
import Link from "next/link";
import { areas, buscar } from "@/lib/busca";
import { PerfilCard, ResumoPerfil } from "./Perfil";
import { Quiet } from "./ui";

const Section = styled.section`
  padding-block: 2rem 4rem;
  h1 { margin-bottom: 1rem; }
  .layout { display: grid; gap: 1.5rem; margin-top: 2rem; align-items: start; }
  @media(min-width: 52rem) { .layout { grid-template-columns: 18rem minmax(0,1fr); } }
  h1 { color: #014c37; }
  .resumo { color: #014c37; font-size: 1.125rem; margin-bottom: .5rem; }
  .comparacao { margin-bottom: 1.5rem; padding: 1rem; border: 1px solid #007756; border-radius: 1rem; }
  .comparacao h2 { font-size: 1.25rem; color: #014c37; }
  .dupla { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 1rem; overflow-wrap: anywhere; }
  .dupla div { border-top: 1px solid #c9e4dc; padding-top: .75rem; margin-top: .75rem; }
  .dupla p { display: flex; align-items: center; gap: .5rem; margin-top: .5rem; }
  .dupla svg { flex-shrink: 0; }
  .dupla div { border-top: .5rem solid var(--cor-area); }
  @media(max-width: 32rem) { .dupla { grid-template-columns: 1fr; } }
  .status strong { color: #014c37; font-size: 1.125rem; }
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr));
    gap: 1.25rem;
  }
  form { display: grid; gap: 1rem; min-width: 0; padding: 1.25rem; background: #effaf6; border-radius: 1rem; }
  label { font-weight: 700; min-width: 0; }
  input,select { min-width: 0; }
  .status button[aria-pressed=true] { color: white; background: #014c37; padding: .5rem; border-radius: .5rem; }
  form input, form select {
    display: block;
    margin-top: .4rem;
    width: 100%;
    padding: .75rem;
    border: 1px solid #526d65;
    background: white;
    border-radius: .5rem;
    font-weight: 400;
  }
  .status { gap: .5rem; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; margin-block: 1rem; }
`;

export default function Busca() {
  const [termo, setTermo] = useState("");
  const { area, modo, setArea, setModo } = usePreferencias();
  const [selecao, setSelecao] = useState<number[]>([]);
  const dupla = buscar("", "", "").filter(p => selecao.includes(p.id));

  function comparar(id: number) {
    setSelecao(ids => ids.includes(id) ? ids.filter(item => item !== id) : [...ids, id].slice(0, 2));
  }

  const [favoritos, setFavoritos] = useState<number[]>([]);
  const [somenteSalvos, setSomenteSalvos] = useState(false);
  const [aviso, setAviso] = useState("");
  const lista = buscar(termo, area, modo).filter(p => !somenteSalvos || favoritos.includes(p.id));

  useEffect(() => {
    const carregar = () => {
      try {
        const ids = JSON.parse(localStorage.getItem("lacrei:perfis") ?? "[]");
        if (Array.isArray(ids)) setFavoritos(buscar("", "", "").map(p => p.id).filter(id => ids.includes(id)));
      } catch {
        setAviso("Não foi possível recuperar os favoritos neste navegador.");
      }
    };
    carregar();
  }, []);

  function alternar(id: number) {
    const novos = favoritos.includes(id) ? favoritos.filter(item => item !== id) : [...favoritos, id];
    setFavoritos(novos);
    try {
      localStorage.setItem("lacrei:perfis", JSON.stringify(novos));
      setAviso("");
    } catch {
      setAviso("Os favoritos serão mantidos apenas enquanto esta página estiver aberta.");
    }
  }

  function limpar() {
    setSomenteSalvos(false);
    setTermo("");
    setArea("");
    setModo("");
  }

  return (
    <Section className="wrap">
      <Link href="/">← Rever minhas escolhas</Link>
      <h1>Meu espaço de cuidado</h1>
      <p className="resumo"><strong>{area || "Todas as especialidades"}</strong> · {modo || "Online e presencial"}</p>
      <p>Explore perfis fictícios. Esta demonstração não realiza agendamentos.</p>
      <div className="layout">
      <form role="search" aria-label="Filtros de profissionais" onSubmit={e => e.preventDefault()}>
        <h2>Filtros</h2>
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
        <Quiet onClick={limpar}>Limpar filtros</Quiet>
      </form>
      <div>
      <div className="status">
        <strong role="status">{lista.length === 1 ? "1 perfil" : `${lista.length} perfis`}</strong>
        <Quiet aria-pressed={somenteSalvos} onClick={() => setSomenteSalvos(!somenteSalvos)}>
          {somenteSalvos ? "Mostrar todos" : "Só favoritos"} ({favoritos.length})
        </Quiet>

      </div>
      <section className="comparacao" aria-label="Comparação de profissionais">
        <h2 aria-live="polite" aria-atomic="true">Comparar perfis ({dupla.length} de 2)</h2>
        {dupla.length < 2 && <p>{dupla.length ? "Escolha mais um perfil. Você pode mudar os filtros." : "Marque dois perfis para ver as diferenças lado a lado."}</p>}
        <div className="dupla">
          {dupla.map(p => (
            <div key={p.id} data-area={p.area}>
              <strong>{p.nome}</strong>
              <p>{p.modo}</p>
              <ResumoPerfil perfil={p} />
              <Quiet aria-label={`Remover ${p.nome} da comparação`} onClick={() => comparar(p.id)}>Remover</Quiet>
            </div>
          ))}
        </div>
      </section>
      {aviso && <p role="alert">{aviso}</p>}
      {somenteSalvos && !favoritos.length ? <p>Use o coração nos perfis para criar sua lista de favoritos.</p> : lista.length === 0 && <p>Nenhum perfil encontrado. Tente outra cidade ou remova um filtro.</p>}
      <div className="grid">
        {lista.map(p => <PerfilCard key={p.id} selecionado={selecao.includes(p.id)}
          limite={selecao.length === 2} comparar={() => comparar(p.id)} perfil={p} salvo={favoritos.includes(p.id)} alternar={() => alternar(p.id)} />)}
      </div>
      </div>
      </div>
    </Section>
  );
}
