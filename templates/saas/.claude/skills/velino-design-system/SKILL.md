---
name: velino-design-system
description: Como trazer a marca ou o design system da pessoa para este template — a partir de documentação (Figma, Storybook, Notion, PDF) ou de código (pacote npm, monorepo, pasta de componentes). Use ao aplicar cores, fonte, logo ou ao substituir os primitivos pelos componentes que a pessoa quer usar.
---

# Trazer marca ou design system

Este template **nasce com as cores do Velino**. Os primitivos em
`src/components/ui/` são só um fallback para o protótipo funcionar sozinho.
O trabalho real é trocar essa base pela marca ou pelos componentes da pessoa.

## Antes de escrever qualquer código

Pergunte (ou confirme com o que a pessoa já passou) **qual é a fonte**:

1. **Só a marca** — logo, cores, fonte (sem componentes próprios).
2. **Documentação** — Figma (variáveis), Storybook, Notion, PDF, markdown,
   guidelines da empresa.
3. **Código** — pacote npm (`@empresa/ui`), pasta do monorepo, Storybook com
   código, ou componentes que a pessoa colou / apontou.

Se a pessoa não disser, pergunte em uma frase. Não assuma mapeamento
abstrato sem material.

## Camadas (não misture)

1. **Tokens** — `src/styles.css`, bloco `:root`. Única fonte de cor e fonte.
2. **Primitivos** — `src/components/ui/`. Usam só tokens. Fallback até
   existir DS da pessoa.
3. **Telas** — `src/screens/`. Compõem primitivos; **nunca** definem cor
   própria nem importam componentes “de fora” sem passar por `ui/`.

## Caminho A — só a marca

1. Extraia da pessoa: cor primária, hover se houver, fundo, texto, fonte,
   raios, logo/nome.
2. Preencha o `:root` em `src/styles.css`:
   - primária → `--brand`; hover → `--brand-strong`; fundo suave →
     `--brand-soft`; texto sobre a primária → `--brand-ink`;
   - texto → `--ink` / `--muted` / `--faint`;
   - página / cartão / borda → `--canvas` / `--surface` / `--line`;
   - fundo suave / hover de linha → `--soft` / `--highlight`;
   - sucesso / alerta / erro → `--ok` / `--warn` / `--risk` (e pares `-soft`);
   - fonte → `--font-sans`; raios → `--radius-control` / `--radius-card`.
3. Troque o nome e o símbolo na sidebar do `App` e o `<title>` no
   `index.html`.
4. Não mexa nos primitivos: se os tokens estão certos, o visual acompanha.
5. Anote a origem no `README.md` (ex.: “Tokens a partir do brand kit
   enviado em …”).

## Caminho B — documentação (sem código de componente)

Material típico: variáveis do Figma, tokens em JSON/CSS, Storybook só
visual, Notion/PDF de guidelines.

1. Localize a tabela/lista de **cores, tipografia e raios** (ignore
   animações e layouts de página).
2. Mapeie para o `:root` como no caminho A. Se a doc usar outros nomes
   (`primary`, `neutral-900`, `spacing-md`), traduza — não invente tokens
   novos no template.
3. Se a doc mostrar componentes mas **não houver código**:
   - ajuste tokens e, se necessário, **variantes/props** dos primitivos
     atuais (tamanho, raio, peso) para se aproximar;
   - **não** redesenhe telas a partir de prints;
   - diga o que ficou aproximado e o que falta (ex.: “o Button do DS tem
     três tamanhos; mapeamos o médio”).
4. Se a pessoa puder apontar o repositório ou o pacote dos componentes
   depois, trate isso no caminho C.
5. Registre no `README.md` o link ou o arquivo da documentação usada.

## Caminho C — código (pacote, monorepo ou pasta)

Material típico: `@empresa/ui`, `packages/design-system`, pasta `components/`
copiada, exports do Storybook com implementação.

1. **Inventário:** liste o que o DS exporta que cobre o que as telas usam
   hoje — Button, Input, Select, Switch/Toggle, Card, Badge, Avatar,
   Modal/Dialog, Tabs, EmptyState (ou equivalentes).
2. **Tokens primeiro:** se o pacote expõe tema/CSS variables, mapeie para
   o `:root` (caminho A). Se as cores vêm só dos componentes, ainda
   preencha o `:root` com os valores equivalentes para textos e fundos
   das telas.
3. **Substitua arquivo a arquivo em `src/components/ui/`** por um
   *adaptador* fino:
   - importa o componente do DS;
   - reexporta com as **mesmas props** que as telas já usam
     (`variant`, `label`, `testId`, etc.);
   - encaminha `data-testid` (e `data-proto-view` se aplicável) para o
     elemento clicável/visível;
   - se o DS não tiver um equivalente, **mantenha o primitivo atual**
     daquele arquivo e anote a lacuna.
4. **Não reescreva as telas** para importar direto de `@empresa/ui`. O
   ponto de troca é só `components/ui/`.
5. **Modal e abas:** o Velino exige `<dialog>` nativo (ou um wrapper que
   renderize `<dialog>`) e abas com ARIA (`role="tablist"|"tab"|"tabpanel"`,
   `aria-selected`, `aria-controls`). Se o DS usar `div`/`role="dialog"`
   sem `<dialog>`, adapte o Modal para `<dialog>` por fora ou combine o
   visual do DS com a estrutura exigida — não quebre o ancoramento dos
   comentários.
6. Dependência: se for npm, adicione ao `package.json` e garanta que o
   `npm run build` (estático, `base: "./"`) continue sem rede em runtime
   do protótipo.
7. Registre no `README.md` o pacote/caminho e a data do mapeamento.

## Checklist depois de aplicar

- [ ] `:root` reflete a marca/DS (nada de hex solto em telas).
- [ ] `data-testid` existentes foram preservados (skill `velino-prototype`).
- [ ] Modal ainda é `<dialog>`; Tabs ainda têm ARIA completa.
- [ ] `npm run build` passa; o protótipo abre sem rede.
- [ ] `README.md` diz de onde veio o DS (docs, código ou marca).

## O que nunca fazer

- Inventar um design system “bonito” no lugar do da pessoa.
- Copiar prints do Figma como HTML solto nas telas.
- Remover `data-testid` ao trocar um primitivo.
- Importar o DS direto nas telas, contornando `components/ui/`.
- Deixar o azul/roxo do Velino se a pessoa já passou a marca dela —
  o Velino é só o ponto de partida.
