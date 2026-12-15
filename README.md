<img src="./public/jornada.svg" align="right" width="210" alt="" />

# Lacrei Saúde

[![Testes e publicação](https://github.com/Costanza22/lacrei-saude/actions/workflows/pages.yml/badge.svg?branch=main)](https://github.com/Costanza22/lacrei-saude/actions/workflows/pages.yml)
[![Lighthouse mobile](https://github.com/Costanza22/lacrei-saude/actions/workflows/auditoria.yml/badge.svg?branch=main)](https://github.com/Costanza22/lacrei-saude/actions/workflows/auditoria.yml)

**Desafio técnico de Front-end** · Next.js, TypeScript e Styled Components

Como encontrar atendimento em uma cidade, comparar opções e consultar um perfil sem perder os filtros escolhidos? Essa foi a experiência que escolhi desenvolver para o desafio da Lacrei Saúde, com foco na comunidade LGBTQIAPN+ e na navegação por teclado.

[**Acessar a demonstração**](https://costanza22.github.io/lacrei-saude/) · [Buscar profissionais](https://costanza22.github.io/lacrei-saude/profissionais/) · [Testes e publicação](https://github.com/Costanza22/lacrei-saude/actions/workflows/pages.yml)

<br clear="right" />

> Os seis perfis são fictícios. A demonstração funciona sem cadastro e não realiza agendamentos. Os termos de busca ficam no navegador.

[Extras](#extras) · [Como executar](#execução-local) · [Decisões de projeto](#decisões-de-projeto) · [Testes e acessibilidade](#testes-e-acessibilidade) · [Uso de IA e aprendizado](#uso-de-ia-e-refatoração) · [Deploy](#deploy-no-github-pages)

## Extras

Além dos requisitos do desafio, implementei recursos para que a pessoa possa explorar opções no próprio ritmo e retomar uma escolha.

| Recurso | Como experimentar |
| --- | --- |
| Ajustes de leitura | Abra o menu no cabeçalho, altere a fonte entre 90% e 130% ou ative o alto contraste. As escolhas acompanham a navegação. Use **Restaurar padrão** ou recarregue a página para redefini-las. |
| Página 404 | Abra um [endereço inexistente](https://costanza22.github.io/lacrei-saude/endereco-inexistente/) e use os atalhos para voltar à jornada ou acessar a busca. |
| Testes de ponta a ponta | O [Playwright](./e2e/jornada.spec.ts) testa o menu no celular, a jornada com comparação e favoritos e o retorno a partir de uma resposta HTTP 404. Uma falha impede o deploy. |
| Indicadores do GitHub Actions | Os selos no topo abrem o histórico de testes e publicação e o da auditoria mobile. O selo do Lighthouse indica a execução da auditoria. As notas estão na seção de testes. |
| Busca guiada | Escolha uma área e avance. Use **Voltar** para rever a resposta ou confira quantos perfis combinam com as duas escolhas antes de abrir a lista. |
| Comparação entre buscas | Na [busca sem filtros](https://costanza22.github.io/lacrei-saude/profissionais/), marque **Comparar** em Camila Moraes. Digite `Recife` e marque Rafael Lima. Os dois continuam na comparação, mesmo com Camila fora do filtro atual. |
| Favoritos neste navegador | Marque o coração, recarregue a página e abra **Só favoritos**. Para remover o perfil, desmarque o coração. Apenas os identificadores dos perfis ficam no `localStorage`. |
| Busca sem acentos | Digite `sao paulo` para encontrar perfis de São Paulo. |

Também automatizei a verificação de lint, testes unitários, build e testes de ponta a ponta antes de cada [publicação no GitHub Pages](./.github/workflows/pages.yml). A [auditoria mobile](./.github/workflows/auditoria.yml) pode ser executada separadamente pelo GitHub Actions.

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

A jornada divide as escolhas em duas etapas. No painel, **Comparar** exibe dois perfis lado a lado em telas largas e um abaixo do outro em telas pequenas. A seleção permanece ao trocar de cidade ou especialidade, mesmo quando um perfil sai dos resultados. Use **Remover** para trocar uma das pessoas.

O rodapé reúne [contato](./app/contato/page.tsx), apresentação, propósito, acessibilidade, central de dúvidas e três páginas de segurança e privacidade. Os textos descrevem esta demonstração. Os documentos oficiais ficam identificados como links externos.

Usei o **App Router do Next.js** para compartilhar o cabeçalho, o rodapé e o tema no [layout principal](./app/layout.tsx). Ao navegar entre o [início](./app/page.tsx) e a [busca](./app/profissionais/page.tsx), o conteúdo de `children` muda e a navegação permanece disponível. Os detalhes de cada perfil abrem em um [diálogo nativo](./components/Perfil.tsx), preservando os filtros e a posição na lista.

Os cartões e a comparação usam o mesmo [ResumoPerfil](./components/Perfil.tsx) para exibir especialidade, cidade e descrição. As janelas de perfil e de leitura compartilham [Dialogo](./components/ui.tsx). Cada especialidade mantém a mesma cor ao filtrar a lista e continua identificada por texto.

### Identidade visual e responsividade

O Marsha Design System orientou a paleta Emerald e a escala tipográfica. Reuni cores, pesos e tamanhos em um [tema tipado](./styles/theme.ts) para reutilizá-los com **TypeScript e Styled Components**. O [registro de estilos](./lib/registry.tsx) inclui o CSS no HTML durante a renderização, e o [ThemeProvider](./lib/providers.tsx) disponibiliza o tema aos componentes.

O cabeçalho usa as versões compacta e horizontal da marca, conforme a largura da tela. No celular, os ícones de ajuda e busca mantêm seus nomes acessíveis. O rodapé organiza os links por assunto e inclui um atalho para voltar ao topo. Os arquivos da marca vêm do [site institucional da Lacrei Saúde](https://lacreisaude.com.br/). O layout pré-carrega a fonte variável Nunito no subconjunto latino. Os links secundários do rodapé aguardam a navegação para carregar as rotas. Os ícones são do Lucide.

A [ilustração principal](./public/jornada.svg) e a marca do cabeçalho aparecem na primeira tela e carregam de imediato. A [marca do rodapé](./public/marca-rodape.svg) usa `next/image` com `loading="lazy"` e dimensões definidas. Assim, o navegador pode adiar a transferência até a imagem se aproximar da área visível sem deslocar o conteúdo.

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

### Playwright no build do GitHub Pages

A suíte tem 16 testes de navegador. Além dos três fluxos de uso, os [13 testes de acessibilidade](./e2e/acessibilidade.spec.ts) verificam as dez páginas e a resposta 404 em 320 px, o teclado, o foco e os diálogos. O axe analisa também a comparação e o alto contraste com fonte a 130%.

O axe detectou que os nomes acessíveis dos botões de fonte omitiam A+ e A−. Incluí os símbolos no início dos nomes e repeti a suíte. Os testes automáticos complementam a avaliação manual e não certificam conformidade integral com as WCAG.

Após instalar as dependências, execute no PowerShell, na raiz do projeto.

```powershell
npx playwright install chromium
$env:GITHUB_PAGES = "true"
$env:NEXT_PUBLIC_BASE_PATH = "/lacrei-saude"
npm run build
Remove-Item Env:GITHUB_PAGES, Env:NEXT_PUBLIC_BASE_PATH
npm run test:e2e
```

O Playwright serve a pasta `out/` em um endereço local e encerra o servidor ao terminar. Para testar diretamente o site publicado, defina `$env:E2E_URL = "https://costanza22.github.io/lacrei-saude/"` antes do teste e use `Remove-Item Env:E2E_URL` depois.

### Teste com o Narrador do Windows

Na versão com favoritos e comparação, o teste foi repetido no Chrome com o Narrador do Windows. Na página inicial, selecione **Psicologia**, avance e mantenha **Tanto faz** para ver Camila e Marina.

| Ação | Resultado observado |
| --- | --- |
| Avançar com Enter | O Narrador anunciou o título “Como prefere o atendimento?”. |
| Marcar o coração de Camila | O leitor identificou “Favoritar Camila Moraes” como botão de alternância. A contagem visual passou de zero para um e voltou a zero ao desfazer a marcação. |
| Marcar Comparar com Espaço nos dois perfis | O leitor anunciou “Comparar perfis, um de dois” e depois “dois de dois”. |
| Abrir o perfil de Camila com Enter | O leitor identificou a caixa de diálogo pelo nome e anunciou Fechar. Esc fechou o diálogo. |

O teste anterior dos filtros também foi feito com o Narrador no Chrome.

| Ação | Resultado observado |
| --- | --- |
| Navegar com Tab e Shift+Tab | O Narrador leu “Nome, cidade ou especialidade” e identificou “Especialidade” como caixa de combinação. |
| Pesquisar `Recife` e substituir por `Camila` | A contagem anunciada mudou de “dois perfis” para “um perfil”. |
| Ir até **Ver perfil** e pressionar Enter | O leitor anunciou “Ver perfil de Camila Moraes”, identificou a caixa de diálogo pelo nome e leu o botão **Fechar**. |
| Pressionar Esc | O diálogo fechou. Uma verificação do foco no navegador confirmou o retorno ao botão que abriu o perfil. |

Também foram verificadas as dez rotas em 320, 375, 768 e 1280 px, sem rolagem horizontal. Na página inicial, Enter expande uma pergunta. No rodapé, **Voltar ao topo** move o foco para o cabeçalho.

### Lighthouse mobile

Na [auditoria mobile de 15/12/2026](https://github.com/Costanza22/lacrei-saude/actions/runs/49533270571), o Lighthouse 13.8.0 avaliou as duas páginas principais publicadas no GitHub Pages após o refinamento dos cartões e dos ajustes de leitura.

| Página | Desempenho | Acessibilidade |
| --- | ---: | ---: |
| Início | 98 | 100 |
| Busca de profissionais | 100 | 100 |
| **Mínimo do desafio** | **80** | **90** |

As notas podem variar. Para repetir a medição, aguarde a conclusão do deploy e selecione **Run workflow** em [Lighthouse mobile](https://github.com/Costanza22/lacrei-saude/actions/workflows/auditoria.yml).

## Uso de IA e Refatoração

Usei ChatGPT e Codex para desenvolver as páginas, os filtros, as ilustrações e os testes, configurar o deploy e revisar o README. Fui pedindo explicações linha por linha e exercícios para aplicar fundamentos de JavaScript, React e CSS, como desestruturação, `children` e o uso do tema nos componentes.

A primeira tipagem do tema gerou um erro no ESLint. A [correção](./styles/styled.d.ts) passou a derivar as propriedades do próprio tema. Como o jsdom não reproduziu a abertura das dúvidas com Enter, o teste automatizado usa clique e a validação com teclado foi feita no navegador.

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
