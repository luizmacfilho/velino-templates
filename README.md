# Velino Templates

Templates base para construir protótipos com a sua IA e revisar no Velino.

Cada template é um projeto completo e autossuficiente: você baixa, abre no
Cursor ou no Claude Code, pede para a IA construir o seu produto sobre a
base, gera o pacote e publica a versão no Velino — onde o time revisa com
comentários ancorados em cada elemento e aprova a versão que a engenharia
vai construir.

## Templates

| Template | Para quê | Status |
| --- | --- | --- |
| [SaaS](templates/saas/) | Painéis, dashboards e áreas logadas (React + Vite + TypeScript + Tailwind) | Pronto |
| Landing page | Sites de produto e páginas de captura | Planejado |
| Mobile | Fluxos de aplicativo em moldura de celular | Planejado |
| E-commerce | Loja e checkout | Planejado |

## Como usar

1. **Pegue o template** — baixe o `.zip` do template ou clone este
   repositório e copie a pasta dele.
2. **Construa com a sua IA** — abra a pasta no Cursor ou no Claude Code.
   Cada template traz skills (`velino-prototype` e `velino-design-system`)
   que ensinam a IA a manter as convenções do Velino: telas identificadas,
   elementos estáveis para os comentários sobreviverem às iterações, marca
   trocável por tokens e pacote de publicação.
3. **Publique no Velino** — `npm run package` dentro do template gera o
   `.zip` da versão. Envie no seu projeto do Velino e compartilhe com o time.

## O que todo template garante

- Build estático que funciona como arquivo, sem servidor e sem rede.
- Comentários do Velino ancorados de forma estável entre uma versão e outra
  (`data-proto-view` por tela, `data-testid` nos elementos interativos,
  `<dialog>` nativo e abas com ARIA).
- Tokens de partida com as cores do Velino; skill para trazer a marca ou o
  design system da pessoa a partir de documentação ou de código (primitivos
  são só fallback).
- Telas de exemplo reais e removíveis, para a IA partir de padrões prontos
  em vez de uma página em branco.
