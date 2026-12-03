---
name: velino-design-system
description: Como aplicar uma marca ou mapear um design system existente neste template. Use ao trocar cores, fonte ou logo, ao adaptar o visual para um cliente ou ao trazer tokens e componentes de um design system da empresa.
---

# Marca e design system neste template

O visual é construído em camadas, nesta ordem:

1. **Tokens** — `src/styles.css`, bloco `:root`. Cor de marca, textos,
   superfícies, estados (ok/warn/risk), fonte e raios. É a única fonte de cor
   e fonte do projeto.
2. **Primitivos** — `src/components/ui/` (Button, Input, Select, Switch,
   Card, Badge, Avatar, Modal, Tabs, EmptyState). Usam somente os tokens.
3. **Telas** — `src/screens/`. Compõem primitivos; não definem cor própria.

## Aplicar uma marca (cores, fonte, nome)

1. Troque os valores no `:root` de `src/styles.css`:
   - `--brand`, `--brand-strong` (hover), `--brand-soft` (fundos suaves) e
     `--brand-ink` (texto sobre a cor de marca);
   - `--font-sans` pela fonte da marca (importe a fonte no CSS ou use uma do
     sistema; o build precisa continuar funcionando offline se a fonte for
     local — prefira `@font-face` com arquivo no projeto ou pilha do sistema);
   - ajuste `--ink`, `--muted`, `--canvas`, `--surface` e `--line` apenas se a
     marca pedir superfícies diferentes das neutras atuais.
2. Mantenha contraste legível: texto sobre `--brand` usa `--brand-ink`;
   `--brand-strong` precisa contrastar com texto branco e com `--brand-soft`.
3. Troque o nome e o símbolo da marca no `App` (sidebar) e o `<title>` no
   `index.html`.
4. Não altere os primitivos para "combinar": se a marca está nos tokens, tudo
   combina. Só mexa em `components/ui` se a marca mudar forma (raio já é
   token: `--radius-control` e `--radius-card`).

## Mapear o design system de uma empresa

Quando a empresa já tem um design system (tokens publicados, Figma com
variáveis, ou biblioteca de componentes):

1. **Mapeie os tokens dela para os tokens do template**, nesta equivalência:
   - cor primária/ação → `--brand` (+ hover → `--brand-strong`, fundo suave →
     `--brand-soft`);
   - texto principal/secundário → `--ink`/`--muted` (e `--faint` para o mais
     fraco);
   - fundo de página/superfície/borda → `--canvas`/`--surface`/`--line`;
   - sucesso/alerta/erro → `--ok`/`--warn`/`--risk` (e os pares `-soft`);
   - fonte → `--font-sans`; raios de controle/cartão → `--radius-control`/
     `--radius-card`.
2. **Se ela tem componentes React próprios**, substitua os arquivos em
   `src/components/ui/` por adaptadores que usam os componentes dela,
   **mantendo as props atuais e todos os `data-testid`**. As telas não devem
   mudar.
3. **Se ela só tem Figma**, extraia os valores das variáveis de cor/fonte e
   aplique o passo "Aplicar uma marca". Não recrie componentes a partir de
   prints: os primitivos já cobrem os padrões das telas.
4. Registre no `README.md` do projeto de onde vieram os tokens (link do
   Figma, pacote ou decisão), para a próxima iteração saber a fonte.

## O que nunca fazer

- Cor ou fonte escrita direto numa tela ou componente (hex solto, `style`
  com cor). Tudo passa pelos tokens.
- Remover `data-testid` ao trocar um primitivo pela versão da empresa — a
  skill `velino-prototype` explica por que eles são estáveis.
- Trocar `<dialog>` ou as abas ARIA por equivalentes visuais: são requisitos
  do Velino, não escolhas de estilo.
