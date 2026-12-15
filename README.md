<img src="./public/jornada.svg" align="right" width="210" alt="" />

# Lacrei Saúde

**Desafio técnico de Front-end** · Next.js, TypeScript e Styled Components

Como encontrar atendimento em uma cidade, comparar opções e consultar um perfil sem perder os filtros escolhidos? Essa foi a experiência que escolhi desenvolver para o desafio da Lacrei Saúde, com foco na comunidade LGBTQIAPN+ e na navegação por teclado.

[**Acessar a demonstração**](https://costanza22.github.io/lacrei-saude/) · [Buscar profissionais](https://costanza22.github.io/lacrei-saude/profissionais/) · [Testes e publicação](https://github.com/Costanza22/lacrei-saude/actions/workflows/pages.yml)

<br clear="right" />

> Os seis perfis são fictícios. A demonstração funciona sem cadastro e não realiza agendamentos. Os termos de busca ficam no navegador.

[Como executar](#execução-local) · [Decisões de projeto](#decisões-de-projeto) · [Testes e acessibilidade](#testes-e-acessibilidade) · [Uso de IA e aprendizado](#uso-de-ia-e-refatoração) · [Deploy](#deploy-no-github-pages)

## Como testar a busca

Na página inicial, escolha **Nutrição**, selecione **Continuar** e marque **Online**. O link muda para **Ver 1 perfil** e leva ao resultado de João Luz. Use o coração para salvar o perfil e **Só favoritos** para consultar sua lista. Selecione **Limpar filtros** antes de seguir o roteiro abaixo.

Escolhi mostrar a quantidade de perfis já na primeira página para que a pessoa possa ajustar suas escolhas antes de avançar. O contexto do React mantém especialidade e formato durante a navegação interna. Recarregar a página reinicia os filtros. Apenas os identificadores dos perfis fictícios marcados como favoritos ficam no `localStorage` deste navegador.

| Ação | Resultado esperado |
| --- | --- |
| Digite `sao paulo` | Dois perfis de São Paulo, mesmo sem o acento. |
| Selecione **Psicologia** | Apenas o perfil de Camila Moraes. |
| Abra **Ver perfil** e pressione **Esc** | O diálogo fecha e o foco volta ao botão de origem. |
| Mantenha os filtros e escolha **Presencial** | A lista fica vazia e a página sugere ajustar a busca. |
| Selecione **Limpar filtros** | Os seis perfis voltam a aparecer. |

## Execução local

Use **Git, Node.js 24 e npm**. A aplicação não requer chaves de API nem banco de dados.

```bash
git clone https://github.com/Costanza22/lacrei-saude.git
cd lacrei-saude
npm ci
npm run dev
```

Abra [a página inicial](http://localhost:3000) ou [a busca](http://localhost:3000/profissionais). Para testar a versão de produção localmente, encerre o servidor com **Ctrl+C**, execute `npm run build` e depois `npm start`.

## Decisões de projeto

### Duas páginas principais e oito de apoio

A jornada divide as escolhas em duas etapas. No painel, **Comparar** coloca dois perfis lado a lado. A seleção permanece ao trocar de cidade ou especialidade, mesmo quando um perfil sai dos resultados. Use **Remover** para trocar uma das pessoas.

O rodapé reúne [contato](./app/contato/page.tsx), apresentação, propósito, acessibilidade, central de dúvidas e três páginas de segurança e privacidade. Os textos descrevem esta demonstração. Os documentos oficiais ficam identificados como links externos.

Usei o **App Router do Next.js** para compartilhar o cabeçalho, o rodapé e o tema no [layout principal](./app/layout.tsx). Ao navegar entre o [início](./app/page.tsx) e a [busca](./app/profissionais/page.tsx), o conteúdo de `children` muda e a navegação permanece disponível. Os detalhes de cada perfil abrem em um [diálogo nativo](./components/Perfil.tsx), preservando os filtros e a posição na lista.

### Identidade visual e responsividade

O Marsha Design System orientou a paleta Emerald e a escala tipográfica. Reuni cores, pesos e tamanhos em um [tema tipado](./styles/theme.ts) para reutilizá-los com **TypeScript e Styled Components**. O [registro de estilos](./lib/registry.tsx) inclui o CSS no HTML durante a renderização, e o [ThemeProvider](./lib/providers.tsx) disponibiliza o tema aos componentes.

O cabeçalho usa as versões compacta e horizontal da marca, conforme a largura da tela. No celular, os ícones de ajuda e busca mantêm seus nomes acessíveis. O rodapé organiza os links por assunto e inclui um atalho para voltar ao topo. Os arquivos da marca vêm do [site institucional da Lacrei Saúde](https://lacreisaude.com.br/). A tipografia usa Nunito local e os ícones são do Lucide.

A [ilustração principal](./public/acolhimento.svg) e a marca do cabeçalho aparecem na primeira tela e carregam de imediato. A [marca do rodapé](./public/marca-rodape.svg) usa `next/image` com `loading="lazy"` e dimensões definidas. Assim, o navegador pode adiar a transferência até a imagem se aproximar da área visível sem deslocar o conteúdo.

### Busca com dados simulados

O [arquivo JSON](./data/profissionais.json) simula a resposta de uma API. A [função de busca](./lib/busca.ts) ignora acentos e diferenças entre maiúsculas e minúsculas ao comparar o texto. Os cartões preservam a grafia original. A [interface de busca](./components/Busca.tsx) combina os filtros e anuncia a quantidade de perfis por meio de `role="status"`.

## Testes e acessibilidade

| Comando | Verificação |
| --- | --- |
| `npm run lint` | Analisa o código com ESLint. |
| `npm test` | Executa os dez testes com Vitest e jsdom. |
| `npm run build` | Verifica os tipos e gera a versão de produção. |

Os [cinco testes de componentes](./tests/componentes.test.tsx) usam React Testing Library para verificar o destino do link de busca, o primeiro foco no cabeçalho, a navegação pelo rodapé, a expansão das dúvidas e a combinação e limpeza dos filtros.

Os [dois testes com o leitor virtual Guidepup](./tests/leitura.test.tsx) verificam a ordem de leitura, a contagem após aplicar um filtro e o conteúdo acessível do diálogo. Como o jsdom não reproduz a abertura nativa do diálogo, a navegação por teclado também foi verificada no site publicado.

Na versão com favoritos, repeti os testes com o leitor virtual Guidepup e verifiquei no navegador a seleção por teclado, a abertura com Enter e o retorno do foco com Esc. Os [testes da jornada](./tests/jornada.test.tsx) cobrem a passagem das escolhas para a busca e a persistência e remoção de favoritos.

### Teste com o Narrador do Windows

Antes da inclusão dos favoritos, a verificação foi feita no Google Chrome com o Narrador do Windows ativado. Para reproduzi-la, abra a busca e siga os passos abaixo.

| Ação | Resultado observado |
| --- | --- |
| Navegar com Tab e Shift+Tab | O Narrador leu “Nome, cidade ou especialidade” e identificou “Especialidade” como caixa de combinação. |
| Pesquisar `Recife` e substituir por `Camila` | A contagem anunciada mudou de “dois perfis” para “um perfil”. |
| Ir até **Ver perfil** e pressionar Enter | O leitor anunciou “Ver perfil de Camila Moraes”, identificou a caixa de diálogo pelo nome e leu o botão **Fechar**. |
| Pressionar Esc | O diálogo fechou. Uma verificação do foco no navegador confirmou o retorno ao botão que abriu o perfil. |

Também foram verificadas as dez rotas em 320, 375, 768 e 1280 px, sem rolagem horizontal. Na página inicial, Enter expande uma pergunta. No rodapé, **Voltar ao topo** move o foco para o cabeçalho.

### Lighthouse mobile

Resultados da [auditoria realizada no GitHub Actions](https://github.com/Costanza22/lacrei-saude/actions/runs/49439736211) com Lighthouse 13.8.0.

| Página | Desempenho | Acessibilidade |
| --- | ---: | ---: |
| Início | 81 | 100 |
| Busca de profissionais | 100 | 100 |

A página inicial ficou um ponto acima da meta de desempenho de 80. Como a pontuação varia por execução, vale repetir a auditoria após mudanças de imagens, fontes ou scripts. A medição cobre as duas páginas principais.
| Mínimo do desafio | 80 | 90 |

As notas podem variar. Para repetir a medição, aguarde a conclusão do deploy e selecione **Run workflow** em [Lighthouse mobile](https://github.com/Costanza22/lacrei-saude/actions/workflows/auditoria.yml).

## Uso de IA e Refatoração

Durante o desenvolvimento, usei o ChatGPT e o Codex para estudar e aplicar fundamentos de front-end. Conforme surgiam dúvidas, fui pedindo explicações linha por linha, exemplos mais simples e exercícios. Depois, voltava ao código do projeto para entender onde aquele conceito aparecia e o que mudava na interface.

### Como apliquei os fundamentos

- **JavaScript.** Comecei praticando funções de seta e desestruturação com objetos simples. Depois, consegui entender como `({ theme }) => theme.colors.primary` extrai o tema das propriedades de um componente e retorna a cor usada no CSS.
- **React.** Para entender `children`, pedi um exemplo com um cartão que recebia um título e um botão. No [layout da aplicação](./app/layout.tsx), reconheci a mesma ideia em outra escala. O conteúdo de cada página fica entre o cabeçalho e o rodapé, dentro do provider.
- **CSS e Design System.** Consultei os valores do [tema](./styles/theme.ts) e pratiquei a troca da cor e do tamanho de um título. Usei `primaryDark` e `headlineXl` para aplicar o verde Emerald-80 e o tamanho de `3rem` sem repetir os valores no componente.

Na etapa de implementação, pedi à IA que desenvolvesse as páginas, os filtros, a ilustração e os testes e configurasse a publicação. Também usei a ferramenta para revisar o README. Os exemplos abaixo mostram dois pontos em que foi preciso rever as sugestões iniciais.

### O que mudou depois da validação

**Tipagem do tema.** A primeira versão de `DefaultTheme` estendia um tipo sem declarar propriedades, o que gerou um erro no ESLint. Na [versão revisada](./styles/styled.d.ts), `colors` e `typography` usam os tipos extraídos diretamente do tema. Assim, o TypeScript acompanha as alterações nesses dois grupos.

**Teclado nas dúvidas frequentes.** O teste com Enter em `summary` falhou no jsdom. Para separar o comportamento do ambiente simulado do comportamento da página, a [suíte automatizada](./tests/componentes.test.tsx) passou a verificar a expansão por clique. A ativação com Enter foi conferida no navegador real.

## Deploy no GitHub Pages

O [workflow de publicação](./.github/workflows/pages.yml) instala as dependências, executa o lint e os testes e gera o site estático em `out/`. A configuração usa `GITHUB_PAGES=true` e `NEXT_PUBLIC_BASE_PATH=/lacrei-saude` para servir as dez rotas e as ilustrações no subdiretório do projeto.

1. Em **Settings → Pages**, selecione **GitHub Actions** como fonte.
2. Envie as alterações para `main` ou abra [Verificar e publicar](https://github.com/Costanza22/lacrei-saude/actions/workflows/pages.yml) e selecione **Run workflow**.
3. Após a publicação, abra as duas páginas em uma janela anônima e repita o fluxo de busca.

Se o site retornar **404**, confira se o Pages está habilitado para a visibilidade atual do repositório e se o último deploy terminou com sucesso. Verifique também se a URL contém `/lacrei-saude/`.

### Rollback

1. Confira com `git status` se a pasta de trabalho está limpa. Atualize a branch com `git switch main` e `git pull --ff-only`.
2. Localize a alteração com `git log --oneline`. Execute `git revert <hash>`, substituindo `<hash>` pelo identificador do commit. A reversão preserva o histórico.
3. Rode `npm run lint`, `npm test` e `npm run build`. Se passarem, envie a reversão com `git push origin main`.
4. Acompanhe o novo deploy e confira a página inicial, os filtros e a abertura de um perfil.
