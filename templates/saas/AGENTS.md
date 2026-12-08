# Template SaaS — Velino

Protótipo React + Vite + TypeScript + Tailwind publicado no Velino e revisado
com comentários ancorados nas telas. Quem constrói aqui é uma IA (Cursor,
Claude ou similar) dirigida por uma pessoa.

## Antes de qualquer alteração

Leia as skills deste projeto — elas têm as regras que não podem ser quebradas:

- `.agents/skills/velino-prototype/SKILL.md` — convenções do Velino
  (`data-proto-view`, `data-testid` estáveis, `<dialog>`, abas ARIA,
  navegação por estado), fluxo de trabalho e como publicar.
- `.agents/skills/velino-design-system/SKILL.md` — trazer marca ou design
  system a partir de documentação ou de código (os tokens nascem com as
  cores do Velino; os primitivos são só fallback).

(As mesmas skills estão em `.claude/skills/` para o Claude Code. Ao editar
uma, atualize a cópia.)

## Comandos

```bash
npm run dev       # desenvolvimento
npm run build     # build estático em dist/ (caminhos relativos)
npm run package   # build + velino-prototype.zip pronto para o Velino
```

## Regras rápidas

- Toda tela tem raiz com `data-proto-view`; todo elemento interativo tem
  `data-testid` — nunca remova ou renomeie um existente.
- Cor e fonte só nos tokens de `src/styles.css`. Telas usam os primitivos de
  `src/components/ui`.
- Sem rotas de servidor e sem rede real: navegação por estado + hash, dados
  locais em `src/data.ts`.
- As telas em `src/screens/` são exemplos marcados como removíveis — ao criar
  o produto real, substitua-as e limpe `src/data.ts`.
