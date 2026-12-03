# Template SaaS · Velino

Base para construir protótipos de produto SaaS (painel administrativo,
dashboard, área logada) com a sua IA e revisar no Velino.

## Começar

```bash
npm install
npm run dev
```

Abra o projeto no Cursor ou no Claude Code e peça a alteração que você quer —
as skills em `.agents/skills/` (ou `.claude/skills/`) ensinam a IA a manter as
convenções do Velino enquanto constrói.

## O que vem dentro

- **Telas de exemplo** (marcadas como removíveis em `src/screens/`): visão
  geral com indicadores e atividade, projetos com busca, abas por status e
  tabela, detalhe do projeto com abas internas e tarefas, e configurações
  com formulário e interruptores.
- **Primitivos** em `src/components/ui/`: botão, campos, cartão, selo,
  avatar, modal com `<dialog>`, abas com ARIA e estado vazio — todos sobre
  tokens.
- **Tokens de marca** em `src/styles.css`: trocar cor, fonte e raio muda o
  produto inteiro sem tocar nas telas.
- **Skills** para a IA: `velino-prototype` (convenções e publicação) e
  `velino-design-system` (aplicar marca ou mapear um DS existente).

## Publicar no Velino

```bash
npm run package
```

Isso gera `velino-prototype.zip`. No Velino, abra o projeto, crie uma nova
versão e envie o arquivo. O time revisa com comentários ancorados em cada
elemento; a versão aprovada é a base para o desenvolvimento.

## Estrutura

```
src/
  App.tsx            navegação por estado + hash e layout (sidebar/topbar)
  data.ts            dados de exemplo usados pelas telas
  styles.css         tokens de marca e tema
  components/ui/     primitivos sobre tokens
  screens/           telas (exemplos removíveis)
scripts/package.mjs  gera o zip de publicação
```

## Adaptar para o seu produto

1. Troque a marca: valores no `:root` de `src/styles.css`, nome e símbolo na
   sidebar do `App` e `<title>` no `index.html`. (Skill `velino-design-system`.)
2. Substitua as telas de exemplo pelas do seu produto, mantendo uma raiz
   `data-proto-view` por tela e `data-testid` nos elementos interativos.
   (Skill `velino-prototype`.)
3. Rode `npm run package` e suba a versão.
