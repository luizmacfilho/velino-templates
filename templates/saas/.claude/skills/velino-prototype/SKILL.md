---
name: velino-prototype
description: Como construir e iterar protótipos neste projeto para publicar no Velino. Use ao criar ou alterar telas, componentes e fluxos, ao preparar o build para upload e ao responder a feedback recebido no Velino.
---

# Protótipos para o Velino

Este projeto gera um protótipo que será publicado no Velino e revisado com
comentários ancorados em elementos da tela. As convenções abaixo fazem esses
comentários sobreviverem às iterações: quando uma tela é regenerada, o Velino
precisa reencontrar o elemento comentado.

## Convenções obrigatórias

1. **Uma raiz por tela com `data-proto-view`.** Cada tela (screen) tem um
   elemento raiz com `data-proto-view="<nome-da-tela>"` (ex.: `overview`,
   `projects`, `project-detail`). É assim que o Velino sabe em qual tela um
   comentário foi feito. Telas novas ganham um nome curto e estável.
2. **`data-testid` estável em tudo que é interativo.** Botões, links, campos,
   abas e itens de lista que abrem algo recebem `data-testid` descritivo
   (ex.: `project-open-p1`, `settings-save`). Nunca remova nem renomeie um
   `data-testid` existente ao iterar — comentários antigos dependem dele.
   Ao criar um elemento novo equivalente a um antigo, reaproveite o mesmo
   `data-testid`.
3. **Modais com `<dialog>` nativo** (use o componente `Modal`). Nada de modal
   feito com `div` fixa: o Velino trata `dialog[open]` de forma especial.
4. **Abas com ARIA completa** (use o componente `Tabs`): `role="tablist"`,
   `role="tab"` com `aria-selected`/`aria-controls` e `role="tabpanel"` com
   `id` correspondente. Comentários dentro de abas dependem desse padrão.
5. **Navegação por estado + hash, nunca por rotas do servidor.** O protótipo
   roda como arquivos estáticos sob um caminho do Velino; recarregar a página
   numa rota quebraria o preview. Use o estado de view do `App` e o hash
   (`#/projects`) como já está feito.
6. **Caminhos sempre relativos.** O `vite.config.ts` usa `base: "./"` — não
   mude. Nada de caminhos absolutos (`/assets/...`) em código ou HTML.
7. **Sem chamadas de rede reais.** Dados são locais (`src/data.ts`) ou
   simulados no cliente. O protótipo precisa funcionar offline, como arquivo.

## Fluxo de trabalho

- **Criar uma tela:** novo arquivo em `src/screens/`, raiz com
  `data-proto-view`, item de navegação no `App` com `data-testid="nav-..."`,
  componentes de `src/components/ui` antes de criar markup novo.
- **Alterar uma tela a partir de feedback:** leia o comentário, localize o
  elemento pelo `data-testid`/texto, ajuste só o necessário e mantenha a
  estrutura ao redor. Não recrie a tela do zero se o pedido é pontual.
- **Remover as telas de exemplo:** as telas em `src/screens/` estão marcadas
  como "TELA DE EXEMPLO". Ao substituí-las pelo produto real, apague também
  os dados que só elas usam em `src/data.ts` e os itens de navegação.

## Publicar no Velino

1. `npm run package` — gera `velino-prototype.zip` (build de `dist/` na raiz
   do zip, com `index.html` de entrada).
2. No Velino: abra o projeto, crie uma nova versão e envie esse `.zip`.
3. Confira a versão publicada no preview antes de avisar o time.

Limites do upload: `.html` ou `.zip`, até 50 MB por envio. O pacote deste
template fica muito abaixo disso; se crescer, investigue o que entrou no build
antes de publicar.

## Checklist antes de publicar

- [ ] Cada tela tem `data-proto-view` e a navegação funciona só com cliques
      (sem recarregar a página).
- [ ] Elementos novos e interativos têm `data-testid`; nenhum existente foi
      removido ou renomeado.
- [ ] Modais usam `Modal` (`<dialog>`) e abas usam `Tabs` (ARIA).
- [ ] `npm run build` passa e `npm run package` gera o zip.
- [ ] O protótipo funciona com a rede desligada.
