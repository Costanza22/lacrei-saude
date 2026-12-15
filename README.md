<img src="./public/acolhimento.svg" align="right" width="210" alt="" />

# Lacrei Saúde

**Desafio técnico de Front-end**

Desenvolvi uma interface para ajudar pessoas LGBTQIAPN+ a encontrar profissionais de saúde por cidade, especialidade e modalidade de atendimento. O projeto explora como tornar essa busca acessível, inclusive para quem navega pelo teclado.

[Início](https://costanza22.github.io/lacrei-saude/) · [Buscar profissionais](https://costanza22.github.io/lacrei-saude/profissionais/) · [Testes e publicação](https://github.com/Costanza22/lacrei-saude/actions/workflows/pages.yml)

<br clear="right" />

> Os seis perfis são fictícios. A demonstração funciona sem cadastro e não realiza agendamentos. Os termos de busca ficam no navegador.

## Experimente o fluxo

Na página inicial, abra uma das dúvidas frequentes ou selecione **Encontrar profissionais**. Os resultados mudam conforme você preenche os filtros.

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

### Duas páginas, uma navegação

Usei o **App Router do Next.js** para compartilhar o cabeçalho, o rodapé e o tema no [layout principal](./app/layout.tsx). Ao navegar entre o [início](./app/page.tsx) e a [busca](./app/profissionais/page.tsx), o conteúdo de `children` muda e a navegação permanece disponível. Os detalhes de cada perfil abrem em um [diálogo nativo](./components/Perfil.tsx), preservando os filtros e a posição na lista.

### Identidade visual e responsividade

O Marsha Design System orientou a paleta Emerald e a escala tipográfica. Reuni cores, pesos e tamanhos em um [tema tipado](./styles/theme.ts) para reutilizá-los com **TypeScript e Styled Components**. O [registro de estilos](./lib/registry.tsx) inclui o CSS no HTML durante a renderização, e o [ThemeProvider](./lib/providers.tsx) disponibiliza o tema aos componentes.

Em telas menores, os links do cabeçalho exibem apenas ícones e mantêm os nomes acessíveis. A grade ajusta o número de colunas ao espaço disponível. A interface usa a fonte Nunito hospedada localmente, ícones Lucide e o nome da marca em texto. A [ilustração original em SVG](./public/acolhimento.svg) carrega de imediato por aparecer na primeira tela.

### Busca com dados simulados

O [arquivo JSON](./data/profissionais.json) simula a resposta de uma API. A [função de busca](./lib/busca.ts) ignora acentos e diferenças entre maiúsculas e minúsculas ao comparar o texto. Os cartões preservam a grafia original. A [interface de busca](./components/Busca.tsx) combina os filtros e anuncia a quantidade de perfis por meio de `role="status"`.

## Testes e acessibilidade

| Comando | Verificação |
| --- | --- |
| `npm run lint` | Analisa o código com ESLint. |
| `npm test` | Executa os seis testes com Vitest e jsdom. |
| `npm run build` | Verifica os tipos e gera a versão de produção. |

Os [cinco testes de componentes](./tests/componentes.test.tsx) usam React Testing Library para verificar o destino do link de busca, o primeiro foco no cabeçalho, a navegação pelo rodapé, a expansão das dúvidas e a combinação e limpeza dos filtros.

O [sexto teste](./tests/leitura.test.tsx) usa o leitor virtual Guidepup para verificar a ordem de leitura do atalho, da ajuda, dos filtros e do primeiro perfil. **Ainda falta validar com NVDA ou VoiceOver** o anúncio dos resultados e do título do diálogo.

No navegador, as duas páginas foram verificadas em **320, 375, 768 e 1280 px**, sem rolagem horizontal. Também foram conferidos o uso de **Enter** nas dúvidas frequentes e o retorno do foco ao fechar um perfil com **Esc**.

### Lighthouse mobile

Resultados da [auditoria realizada no GitHub Actions](https://github.com/Costanza22/lacrei-saude/actions/runs/49430183883) com Lighthouse 13.8.0.

| Página | Desempenho | Acessibilidade |
| --- | ---: | ---: |
| Início | 95 | 100 |
| Busca de profissionais | 100 | 100 |
| Mínimo do desafio | 80 | 90 |

As notas podem variar. Para repetir a medição, aguarde a conclusão do deploy e selecione **Run workflow** em [Lighthouse mobile](https://github.com/Costanza22/lacrei-saude/actions/workflows/auditoria.yml).

## Uso de IA e Refatoração

Usei ChatGPT e Codex durante o desenvolvimento e pedi explicações linha por linha dos trechos que estudamos. Quando tive dúvidas sobre `children`, funções de seta e desestruturação, pratiquei com objetos simples antes de aplicar esses conceitos ao tema. Um exemplo foi entender como `({ theme }) => theme.colors.primary` recebe as propriedades do componente, extrai o tema e retorna uma cor.

Na etapa seguinte, pedi à IA que assumisse a implementação das páginas, dos filtros, da ilustração, dos testes e da publicação. Também usei IA para revisar esta documentação. Duas correções mostram como as sugestões foram verificadas na prática.

- **Tipagem do tema.** O ESLint rejeitou a interface vazia sugerida para `DefaultTheme`. A [declaração revisada](./styles/styled.d.ts) define `colors` e `typography` a partir dos tipos do próprio tema.
- **Interação por teclado.** O teste com Enter no elemento `summary` falhou no jsdom. O teste automatizado passou a verificar a expansão por clique, e a ativação com Enter foi validada separadamente no navegador.

## Deploy no GitHub Pages

O [workflow de publicação](./.github/workflows/pages.yml) instala as dependências, executa o lint e os testes e gera o site estático em `out/`. A configuração usa `GITHUB_PAGES=true` e `NEXT_PUBLIC_BASE_PATH=/lacrei-saude` para servir as duas rotas e a ilustração no subdiretório do projeto.

1. Em **Settings → Pages**, selecione **GitHub Actions** como fonte.
2. Envie as alterações para `main` ou abra [Verificar e publicar](https://github.com/Costanza22/lacrei-saude/actions/workflows/pages.yml) e selecione **Run workflow**.
3. Após a publicação, abra as duas páginas em uma janela anônima e repita o fluxo de busca.

Se o site retornar **404**, confira se o Pages está habilitado para a visibilidade atual do repositório e se o último deploy terminou com sucesso. Verifique também se a URL contém `/lacrei-saude/`.

### Rollback

1. Confira com `git status` se a pasta de trabalho está limpa. Atualize a branch com `git switch main` e `git pull --ff-only`.
2. Localize a alteração com `git log --oneline`. Execute `git revert <hash>`, substituindo `<hash>` pelo identificador do commit. A reversão preserva o histórico.
3. Rode `npm run lint`, `npm test` e `npm run build`. Se passarem, envie a reversão com `git push origin main`.
4. Acompanhe o novo deploy e confira a página inicial, os filtros e a abertura de um perfil.
