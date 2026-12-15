"use client";

import styled from "styled-components";
import { Plus } from "lucide-react";

const Lista = styled.section`
  padding-block: clamp(3rem, 7vw, 6rem);
  display: grid;
  gap: 2rem;
  @media(min-width: 50rem) { grid-template-columns: 2fr 3fr; }
  h2 { color: #014c37; }
  details { border-bottom: 1px solid #a6cdc2; }
  summary { display: flex; align-items: center; justify-content: space-between;
    list-style: none; min-height: 4rem; gap: 1rem; padding-block: .8rem; font-weight: 800; }
  summary::-webkit-details-marker { display: none; }
  svg { color: #007756; flex-shrink: 0; }
  details[open] svg { transform: rotate(45deg); }
  p { max-width: 60ch; padding-bottom: 1.25rem; }
`;

const perguntas = [
  ["Como encontro um perfil?", "Escolha suas preferências e siga o link para ver os perfis. Digite um nome ou uma cidade, escolha uma especialidade ou combine os filtros. Os resultados mudam enquanto você digita."],
  ["Como comparo dois perfis?", "Marque Comparar em dois cartões. A comparação aparece acima dos resultados e continua disponível ao mudar os filtros. Para trocar um perfil, use Remover."],
  ["Posso buscar atendimento online?", "Sim. No campo Atendimento, escolha Online. Para voltar a ver todas as opções, selecione Limpar filtros."],
  ["Preciso informar meus dados?", "Não. A busca nesta demonstração funciona no navegador, sem cadastro. Evite inserir informações pessoais."],
  ["É possível marcar uma consulta?", "Os perfis são fictícios e servem apenas para conhecer a experiência de busca. Esta página não agenda consultas."],
];

export default function Duvidas() {
  return (
    <Lista className="wrap" id="ajuda" aria-labelledby="faq" tabIndex={-1}>
      <h2 id="faq">Dúvidas frequentes</h2>
      <div>
        {perguntas.map(([titulo, texto]) => (
          <details key={titulo}>
            <summary>{titulo}<Plus aria-hidden size={22}/></summary>
            <p>{texto}</p>
          </details>
        ))}
      </div>
    </Lista>
  );
}
