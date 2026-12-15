<img align="right" width="220" src="./public/acolhimento.svg" alt="" />

# Lacrei Saúde

**Desafio técnico de Front-end · Voluntariado**

Uma demonstração de como pessoas LGBTQIAPN+ podem encontrar profissionais de saúde por cidade, especialidade e modalidade de atendimento.

[**Acessar o site**](https://costanza22.github.io/lacrei-saude/) · [Explorar a busca](https://costanza22.github.io/lacrei-saude/profissionais/) · [Ver os testes e o deploy](https://github.com/Costanza22/lacrei-saude/actions/workflows/pages.yml)

<br clear="right" />

## Experimente a busca

Na página inicial, abra uma dúvida frequente ou selecione **Encontrar profissionais**. A busca atualiza os resultados enquanto você digita.

1. Digite `sao paulo` sem acentos. Aparecem dois perfis.
2. Selecione **Psicologia**. Abra **Ver perfil** para consultar os detalhes de Camila Moraes. Pressione **Esc** para voltar à lista.
3. Adicione o filtro **Presencial**. A página informa que não há resultados para essa combinação.
4. Selecione **Limpar filtros** para voltar aos seis perfis.

Os [perfis](./data/profissionais.json) são fictícios. A consulta acontece no navegador, sem envio dos termos de busca a um servidor. A demonstração não oferece cadastro nem agendamento.

## Como rodar o projeto

Use Git, Node.js 24 e npm. Não é preciso configurar chaves de API.

```bash
git clone https://github.com/Costanza22/lacrei-saude.git
cd lacrei-saude
npm ci
npm run dev
```

Abra [localhost:3000](http://localhost:3000). Para testar a versão de produção localmente, encerre o servidor de desenvolvimento com **Ctrl+C**, execute `npm run build` e depois `npm start`.

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento. |
| `npm run lint` | Verifica o código com ESLint. |
| `npm test` | Executa os seis testes com Vitest. |
| `npm run build` | Gera a versão de produção. |
| `npm start` | Inicia o servidor local após o build padrão. |

## Decisões de implementação

**Rotas e componentes.** O App Router do Next.js compartilha o cabeçalho, o rodapé e o tema em [app/layout.tsx](./app/layout.tsx). A [página inicial](./app/page.tsx) apresenta a missão da Lacrei Saúde. A [segunda rota](./app/profissionais/page.tsx) reúne os filtros e os perfis.

**Identidade visual.** O Marsha Design System orientou a escolha dos tons Emerald 60, 70 e 80 e a escala tipográfica. O [tema](./styles/theme.ts) centraliza esses valores. A interface usa Nunito local, ícones Lucide, uma ilustração original em SVG e o nome da marca em texto. No celular, os links do cabeçalho mantêm nomes acessíveis mesmo quando aparecem apenas os ícones.

**Estilos e desempenho.** O [registro do Styled Components](./lib/registry.tsx) inclui o CSS no HTML durante a renderização. O [ThemeProvider](./lib/providers.tsx) distribui o tema tipado com TypeScript. A ilustração principal carrega de imediato porque aparece na primeira tela.

**Dados simulados.** O JSON local permite testar a busca sem depender de uma API externa. A [função de busca](./lib/busca.ts) desconsidera acentos e diferenças entre maiúsculas e minúsculas na comparação, preservando a grafia original nos cartões.

## Testes e acessibilidade

### Testes automatizados

Execute `npm test` na raiz do projeto. A suíte usa Vitest, jsdom e React Testing Library.

| Arquivo | Comportamentos verificados |
| --- | --- |
| [componentes.test.tsx](./tests/componentes.test.tsx) | Link para a busca, primeiro foco do cabeçalho, retorno pelo rodapé, expansão de dúvidas e combinação e limpeza dos filtros. |
| [leitura.test.tsx](./tests/leitura.test.tsx) | Ordem de leitura do atalho, da ajuda, dos filtros e do primeiro perfil com o leitor virtual Guidepup. |

### Verificações no navegador

- As duas páginas foram verificadas em 320, 375, 768 e 1280 px, sem rolagem horizontal.
- **Enter** expande uma pergunta. Ao fechar um perfil com **Esc**, o foco retorna ao botão que abriu o diálogo.
- **Pendente:** validar com NVDA ou VoiceOver os nomes dos campos, o anúncio da contagem de resultados e o título do diálogo. O teste com Guidepup é uma simulação.

### Lighthouse em dispositivos móveis

| Página | Desempenho | Acessibilidade |
| --- | ---: | ---: |
| Início | 95 | 100 |
| Busca de profissionais | 100 | 100 |
| **Mínimo do desafio** | **80** | **90** |

[Consultar a medição no site publicado](https://github.com/Costanza22/lacrei-saude/actions/runs/49430183883). As notas podem variar entre execuções. Para repetir a auditoria após um deploy, abra [Lighthouse mobile](https://github.com/Costanza22/lacrei-saude/actions/workflows/auditoria.yml) e selecione **Run workflow**.

## Deploy e rollback

O [workflow de publicação](./.github/workflows/pages.yml) roda a cada push na branch `main`. O GitHub Actions instala as dependências, executa o lint e os testes, gera os arquivos estáticos em `out/` e publica no GitHub Pages.

Na configuração do repositório, selecione **Settings → Pages → GitHub Actions**. O workflow define `GITHUB_PAGES=true` e `NEXT_PUBLIC_BASE_PATH=/lacrei-saude` para servir as rotas e a ilustração no endereço do projeto. Para publicar novamente, use **Actions → Verificar e publicar → Run workflow**.

### Como reverter uma alteração

1. Confira com `git status` se a pasta de trabalho está limpa. Execute `git switch main` e `git pull --ff-only`.
2. Localize o commit que causou o problema com `git log --oneline`.
3. Execute `git revert <hash>`, substituindo `<hash>` pelo identificador do commit. Isso registra a reversão e preserva o histórico.
4. Rode `npm run lint`, `npm test` e `npm run build`. Se passarem, execute `git push origin main`.
5. Acompanhe o deploy no GitHub Actions e repita o exemplo de busca no site público.

## Uso de IA e Refatoração

ChatGPT e Codex apoiaram o estudo de React e TypeScript e participaram da implementação dos componentes, dos filtros, da ilustração, dos testes, da documentação e do deploy. Duas sugestões precisaram de ajustes durante a validação.

- **Tipagem do tema.** A interface vazia sugerida para `DefaultTheme` gerou um erro no ESLint. A [declaração revisada](./styles/styled.d.ts) explicita `colors` e `typography` e reutiliza os tipos do próprio tema.
- **Teclado nas dúvidas frequentes.** O teste com Enter em `summary` falhou no jsdom. O teste automatizado passou a verificar a expansão por clique. A ativação com Enter foi confirmada separadamente no navegador.
