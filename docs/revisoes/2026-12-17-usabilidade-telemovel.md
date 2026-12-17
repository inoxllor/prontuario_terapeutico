# Revisão de usabilidade no telemóvel — 17-12-2026

Critério da 3.0 «Interface adaptada ao telemóvel». Revisão automática da v2 publicada (build local montado como o GitHub Pages, `_site/`), perfil Playwright **Pixel 7** (412×915, ecrã tátil), temas claro e escuro.

## O que foi verificado

| Verificação | Rotas | Resultado |
|---|---|---|
| Sem deslocamento horizontal (largura da página = largura do ecrã) | lista, ficha (amoxicilina, gentamicina), grupo, interações, calculadoras, favoritos, índices, comparar, adicionar, dados, «Mais» | ✅ 0 px em todas |
| Erros de JavaScript na consola | as mesmas | ✅ nenhum |
| Acessibilidade automática (axe, WCAG 2.1 AA) | testes existentes por tema | ✅ 0 violações |
| Alvos de toque ≥ 24×24 px (WCAG 2.2, 2.5.8) | as mesmas | ❌ 9 alvos abaixo → corrigidos (ver abaixo) |
| Botões e campos ≥ 44 px de altura | as mesmas | ✅ todos |
| Barra inferior, cabeçalho compacto, barra de secções fixa | ficha | ✅ (testes Playwright já existentes) |

## Corrigido neste PR

Alvos de toque pequenos demais (medida antes → depois):

- Ligações «RCM deste medicamento», «Pesquisar no Infomed», «Formulário Nacional» (ficha) e as três ligações externas de «Dados»: 20 px → 44 px de altura.
- Código ATC na ficha: 16 px → 24 px.
- «Versão anterior (v1)» no rodapé: 15 px → 24 px; título «Prontuário Clínico» no cabeçalho: 23 px → 27 px.
- Caixa «Arredondar Cr <1,0 para 1,0 mg/dL» na calculadora renal: 13 px sem área de toque → caixa de 20 px dentro de uma etiqueta de 44 px.
- «Fórmula, limitações e referências» nas calculadoras: 20 px → 36 px.

Novo teste Playwright (perfil telemóvel) impede que voltem a aparecer alvos abaixo de 24 px na ficha, calculadoras, dados e interações.

## Por fazer (manual)

- **Leitor de ecrã**: percorrer com TalkBack (Android) e VoiceOver (iPhone) a pesquisa, abrir uma ficha, a barra de secções, a tabela de posologia e o verificador de interações. Os testes automáticos confirmam nomes, papéis e ordem de cabeçalhos, mas não substituem ouvir a leitura.
- **iPhone/Safari**: PWA offline e cabeçalho fixo só testados em Chromium.

Estes dois pontos precisam de um telemóvel real; ficam como os únicos pendentes do critério.
