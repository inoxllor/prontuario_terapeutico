# Auditoria visual e de acessibilidade — 16-12-2026

## Âmbito e versão

- Repositório: `inoxllor/prontuario_terapeutico`
- Base auditada: `main` em `d594fe1c5684c2719b8d71cdce5ab6e424e8a4ab`
- Aplicação: v2 publicada na raiz do GitHub Pages; v1 em `/v1/`.
- Objetivo: rever estrutura visual/responsiva, navegação, semântica, teclado, foco, movimento, contraste automatizável e cobertura de testes.

## Resultado executivo

Não foi identificado um bloqueio crítico de navegação na revisão do código e nos testes E2E existentes. A execução CI da base auditada terminou com **200 testes Playwright aprovados** (Chromium, projetos desktop e emulação Pixel 7), incluindo testes de navegação, pesquisa, monografias, formulários, calculadoras, interações, temas, PWA e funcionamento offline.

A auditoria axe-core da base executou verificações em 10 rotas principais e num estado adicional da posologia em tabela, em quatro temas (`light`, `dark`, `contraste-claro`, `oceano`) e nos dois projetos de viewport. Não foram reportadas violações axe para os critérios WCAG 2.0/2.1 A e AA cobertos. A execução também terminou com `npm audit` sem vulnerabilidades.

**Isto não constitui certificação WCAG nem uma inspeção visual manual completa.** O CI usa Chromium e emulação de viewport; não houve captura e inspeção humana de screenshots, teste com leitor de ecrã, nem validação em browsers/dispositivos físicos.

## Aspetos positivos observados

- Documento declara `lang="pt-PT"` e viewport móvel.
- Existe ligação de salto para `#conteudo` e landmark `main`.
- Navegação principal tem nome acessível, indica a página atual com `aria-current` e o menu móvel expõe `aria-expanded`/`aria-controls`.
- O foco visível está definido globalmente; os campos de formulário têm altura mínima de 44 px.
- Há suporte para `prefers-reduced-motion: reduce`.
- A navegação móvel tem barra inferior e menu «Mais»; as tabelas podem ser percorridas horizontalmente em ecrãs estreitos.
- Os testes exercitam navegação por teclado, estados de secções expansíveis e temas.

## Achado corrigido nesta auditoria

### Título do documento não acompanhava a navegação SPA

**Prioridade: média (usabilidade/acessibilidade).**

O HTML definia um título fixo («Prontuário Clínico»). Ao mudar de rota sem recarregar a página, o título do separador e o anúncio contextual do documento não identificavam a página ou a monografia aberta.

**Correção proposta nesta branch:** atualizar `document.title` em função da rota, incluindo o nome do medicamento quando se abre uma ficha, e acrescentar um teste E2E para consultar, monografia e interações.

## Reforço da cobertura automatizada nesta branch

O teste axe-core foi alargado para incluir a tag `wcag22aa`, além de WCAG 2.0/2.1 A e AA. O resultado desta extensão só pode ser declarado depois de a execução CI da branch terminar. Qualquer falha será tratada como achado, não escondida ou ignorada.

## Limitações e trabalho ainda necessário para fechar a auditoria

1. **Inspeção visual por screenshots:** gerar e rever capturas de todas as rotas críticas em desktop, tablet e telemóvel, verificando alinhamento, hierarquia, truncagem, sobreposição, estados vazios/erro e tabelas largas. A revisão atual do CSS/JS não substitui esta inspeção.
2. **Cobertura dos 12 temas:** axe foi executado em quatro temas representativos, não nos 12 temas disponíveis. Verificar contraste de texto, controlos, estados de foco, alertas e badges em todos.
3. **WCAG 2.2 AA:** aguardar resultado da nova tag axe; complementar com avaliação manual dos critérios que não são verificáveis por automação, incluindo foco não oculto, tamanho/espacamento de alvos e alternativas a gestos de arrastar.
4. **Tecnologias de apoio:** testar percursos reais com NVDA + Firefox/Chrome e VoiceOver + Safari, incluindo menu móvel, pesquisa com sugestões, secções `details/summary`, tabelas e formulários com erros.
5. **Zoom/reflow:** verificar 200% e 400% de zoom, orientação horizontal/vertical e largura equivalente a 320 CSS px, confirmando que não há scroll horizontal da página (exceto tabelas/elementos que legitimamente necessitem).
6. **Compatibilidade:** acrescentar Firefox e WebKit/Safari à matriz automatizada, além de Chromium.
7. **Validação de contraste:** calcular contraste dos pares efetivamente renderizados em todos os temas e estados; a nota no CSS sobre contraste não substitui uma medição sistemática de todos os componentes.

## Estado

- [x] Revisão estática dos pontos centrais de layout, navegação e estilos globais.
- [x] Resultado da CI base: 200/200 testes Playwright aprovados.
- [x] Resultado da auditoria axe existente: sem violações nos cenários WCAG 2.0/2.1 testados.
- [x] Corrigir título de documento estático na branch desta auditoria.
- [x] Acrescentar WCAG 2.2 AA à verificação automatizada na branch.
- [ ] Aguardar CI da branch com as novas verificações.
- [ ] Inspeção humana de screenshots e tecnologias de apoio — ainda não realizada.

## Referências técnicas

- WCAG 2.2: https://www.w3.org/TR/WCAG22/
- axe-core: https://github.com/dequelabs/axe-core
- Playwright: https://playwright.dev/docs/test-configuration
