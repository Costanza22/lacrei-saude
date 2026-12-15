# Lacrei Saúde • Desafio de Front-end

[Início](https://costanza22.github.io/lacrei-saude/) · [Busca de profissionais](https://costanza22.github.io/lacrei-saude/profissionais/) · [Execuções do projeto](https://github.com/Costanza22/lacrei-saude/actions)

Demonstração para o voluntariado. O fluxo começa com uma apresentação da missão da Lacrei e respostas a dúvidas frequentes. A segunda página permite combinar filtros, explorar perfis e fechar o diálogo sem perder a posição na lista. Os seis perfis são fictícios. Não há cadastro nem agendamento.

## Executar localmente

Use Node.js 24 e npm. No terminal, execute os comandos abaixo e abra http://localhost:3000.

~~~sh
git clone https://github.com/Costanza22/lacrei-saude.git
cd lacrei-saude
npm ci
npm run dev
~~~

Para conferir a versão de produção local, encerre o servidor de desenvolvimento, rode `npm run build` e depois `npm start`. Não são necessárias chaves de API.

## Como o projeto funciona

- O App Router do Next.js compartilha cabeçalho, rodapé, tema e registro de estilos em `app/layout.tsx`. O registry coleta o CSS durante a renderização do HTML. O TypeScript conhece as propriedades do tema por meio de `styles/styled.d.ts`.
- A referência visual é o Marsha Design System. As cores Emerald 60, 70 e 80 distinguem ações, estados e títulos. A escala de títulos varia de 32 a 48 px com base de 16 px. A fonte Nunito é servida localmente. O nome em texto e os ícones Lucide adaptam a referência institucional ao fluxo de busca.
- Em telas pequenas, os links do cabeçalho mantêm nomes acessíveis mesmo quando só os ícones aparecem. A grade cresce conforme a largura disponível. A única ilustração é um SVG original e leve, carregado de imediato por aparecer na primeira tela. A rota de busca tem seu próprio código.
- `data/profissionais.json` simula o retorno de uma API. `lib/busca.ts` remove acentos para comparação, combina filtros e preserva a grafia exibida. A consulta não sai do navegador.

## Verificação

Rode `npm run lint`, `npm test` e `npm run build`. Os testes com Vitest, jsdom e React Testing Library verificam o destino do link de busca, o primeiro foco do cabeçalho, o link do rodapé, a expansão das dúvidas e a combinação e limpeza dos filtros.

No navegador, as duas rotas foram verificadas em 320, 375, 768 e 1280 px. Enter expande a pergunta. Ao abrir um perfil com Enter e fechar com Esc, o foco retorna ao botão de origem. A consulta “sao paulo” encontra dois perfis. Aplique Psicologia e Presencial para observar o estado vazio.

O sexto teste usa o leitor virtual Guidepup para conferir a ordem de leitura do atalho, ajuda, filtros e primeiro perfil. É uma simulação. A verificação com NVDA ou VoiceOver permanece pendente. Para reproduzir, percorra a busca com Tab, confira os nomes dos campos e a contagem após digitar e escute o título do diálogo ao abrir um perfil.

### Lighthouse mobile

[Relatório de execução no GitHub Actions](https://github.com/Costanza22/lacrei-saude/actions/runs/49430183883) com Lighthouse 13.8.0 no site público.

| Página | Desempenho | Acessibilidade |
| --- | ---: | ---: |
| Início | 95 | 100 |
| Profissionais | 100 | 100 |

As metas do desafio são 80 em desempenho e 90 em acessibilidade. Os resultados variam entre execuções. Para repetir, abra Actions → Lighthouse mobile → Run workflow depois de concluir o deploy.

## Publicação e rollback

Em Settings → Pages, a fonte é GitHub Actions. A cada push em `main`, o fluxo `.github/workflows/pages.yml` instala as dependências, verifica o código, roda os testes e gera a pasta `out` com `GITHUB_PAGES=true` e `NEXT_PUBLIC_BASE_PATH=/lacrei-saude`. O GitHub Pages serve o HTML pré-renderizado. Para publicar manualmente, abra Actions → Verificar e publicar → Run workflow.

Para desfazer uma regressão, identifique o commit com `git log --oneline`. Na main atualizada e limpa, rode `git revert HASH` substituindo HASH pelo identificador problemático. Valide com os três comandos acima e envie com `git push origin main`. Confira a execução em Actions, abra as duas URLs públicas e teste a busca. O histórico anterior continua disponível.

## Uso de IA e Refatoração

ChatGPT e Codex apoiaram o aprendizado de React e TypeScript e implementaram componentes, ilustração, filtros, testes, documentação e publicação. A sugestão inicial de uma interface vazia para DefaultTheme gerou um erro no ESLint. A declaração passou a explicitar colors e typography com os tipos extraídos do próprio tema. O teste de Enter em summary falhou no ambiente simulado. O teste automatizado passou a verificar a expansão por clique e a interação de teclado foi conferida separadamente no navegador real. Os dados da busca são fictícios.
