# Roadmap e backlog

Fases do briefing v2.0. Cada fase termina numa versão funcional e testada; não se avança com falhas críticas abertas. Estado: ✅ concluído · 🔄 em curso · ⏳ por fazer · ⛔ precisa de aprovação/validação do RG.

## Critérios para considerar a versão 3.0 pronta ✅ (concluída a 20-12-2026)

Definidos pelo RG. Cada critério tem a sua verificação; só se marca quando a verificação passa.

Em 17-12-2026 o RG retirou dos critérios da 3.0 o servidor (módulos institucionais com permissões e testes de autorização no backend): passa para depois da 3.0, nas Fases 5–6.

| Critério | Verificação | Estado |
|---|---|---|
| A pesquisa funciona corretamente | Testes Playwright de pesquisa (DCI, marca, grupo, ATC, indicação, erros de escrita) | ✅ v2 (ATC incluído) |
| Interface adaptada ao telemóvel | Testes Playwright no perfil telemóvel (incl. alvos de toque ≥24 px); revisão de usabilidade | ✅ automático (Pixel 7, [revisão de 17-12-2026](docs/revisoes/2026-12-17-usabilidade-telemovel.md)) · ✅ teste manual com leitor de ecrã e em iPhone (feito pelo RG, 20-12-2026) |
| PWA funciona offline | Teste Playwright offline | ✅ v1 e v2 (Chromium; iPhone/Safari, instalação e uso offline confirmados pelo RG a 20-12-2026) |
| Dados existentes preservados | `npm run validar`; teste de ida e volta v1 → v2; a v2 lê o esquema v2 com o mesmo texto em todas as fichas (`dados-v2.test.ts`) | ✅ v1 · ✅ v2 (17-12-2026) |
| Monografias com fontes identificadas | Aviso "sem ligação ao RCM" = 0 | ✅ 257 de 262 ligadas a 20-12-2026; 5 exceções aceites pelo RG (20-12-2026), sem RCM no Infomed, na CIMA ou na EMA (tinidazol, AAS + dipiridamol, guaifenesina + salbutamol, benzidamina + benzocaína, anticorpos antidigoxina) ([relatório](docs/revisoes/2026-12-20-ligacoes-rcm.md)) |
| Alterações clínicas rastreáveis | Histórico por ficha (versão, data, autor, fonte) + CHANGELOG | ✅ versão, data e autor por ficha (`versoes.json`, mostrados em «Fonte e histórico»); alterações locais registadas; edição base pelo git/CHANGELOG |
| Verificador de interações validado | Casos de referência aprovados pelo RG passam | ✅ 20 casos aprovados pelo RG a 20-12-2026 e a passar |
| Calculadoras com testes de referência | Cada calculadora com casos de valores publicados | ✅ renal, IMC, CHA₂DS₂-VASc/VA, HAS-BLED, CURB-65, NEWS2 (limites das tabelas publicadas, aprovados pelo RG em 2026-12-11) |
| Testes automatizados essenciais passam | CI verde no `main` | ✅ |
| Sem vulnerabilidades críticas conhecidas | `npm audit --audit-level=high` no CI; revisão `code-reviewer` | ✅ |

Fluxo de trabalho por papéis (desenvolvimento, qualidade, revisão clínica): ver [.claude/agents/README.md](.claude/agents/README.md).

## Fase 0 — Auditoria e preparação ✅

| # | Tarefa | Estado | Critérios de aceitação |
|---|---|---|---|
| 0.1 | Diagnóstico técnico do repositório | ✅ | Documento com os 10 pontos do briefing |
| 0.2 | Arquitetura recomendada | ✅ | [ARCHITECTURE.md](ARCHITECTURE.md) |
| 0.3 | Validação estrutural das fichas (`npm run validar`) | ✅ | 459 fichas sem erros; falha com código 1 em erro |
| 0.4 | Testes unitários (Vitest) e de interface (Playwright, desktop + telemóvel) | ✅ | Calculadora renal com valores de referência; verificador; pesquisa; XSS na importação |
| 0.5 | CI no GitHub Actions | ✅ | Validação + testes + `npm audit` em cada PR |
| 0.6 | Documentação base (este ficheiro, CHANGELOG, DATA_MODEL, CLINICAL_SAFETY, TESTING, decisões, problemas) | ✅ | Ficheiros criados e ligados no README |
| 0.7 | Texto da calculadora renal não inferir ausência de ajuste | ✅ | Teste Playwright |

## Fase 1 — Pesquisa, interface e PWA ✅

| # | Tarefa | Estado | Critérios de aceitação |
|---|---|---|---|
| 1.1 | PWA na versão atual: manifest, ícones, service worker, offline, data dos dados | ✅ | Instalável; abre e pesquisa sem rede depois da 1.ª visita; mostra a data dos dados e avisa quando são de cópia local; novos dados substituem a cópia quando há rede; testes Playwright offline |
| 1.2 | Esqueleto v2 (Vite + React + TS strict + Tailwind) em `/v2/`, com build e testes no CI | ✅ (aprovado pelo RG em 2026-12-10; publicação depende da 1.2b) |
| 1.2b | Publicar `/v2/` no GitHub Pages: workflow de deploy + mudar a origem do Pages para "GitHub Actions" | ✅ publicado em 2026-12-10 | v1 continua na raiz; `/v2/` acessível | Build sem erros; CI verde; v1 intacta |
| 1.3 | Portar lógica clínica para `src/domain/` (renal, interações, índices) com os testes da Fase 0 | ✅ | Mesmos resultados que a v1 nos casos de referência |
| 1.3b | Vias de administração na posologia (v1 e v2), deduzidas do texto e marcadas como não validadas | ✅ | Paridade v1/v2 em todas as fichas |
| 1.4 | Pesquisa Fuse.js: DCI, marca, grupo, ATC, indicação; sugestões; filtros | ✅ (ATC desde 2026-12-11) | Encontra "amoxicilna" → amoxicilina; < 50 ms em 459 fichas |
| 1.5 | Monografia com separadores; favoritos e histórico | ✅ (localStorage; IndexedDB na 1.7) | Persistem após recarregar; navegação por teclado |
| 1.6 | Temas claro/escuro (12 atuais), acessibilidade WCAG 2.1 AA | ✅ automático (axe, 0 violações); ✅ teste manual com leitor de ecrã (RG, 20-12-2026) | Contraste ≥ 4,5:1; axe sem violações graves |
| 1.6b | Paridade funcional da v2: grupos/subgrupos, DCI sem ficha, Índices, formulário, exportar/importar, PWA própria | ✅ | Testes de paridade em todas as fichas |
| 1.7 | Migração automática do localStorage da v1 para IndexedDB | ✅ favoritos, histórico, registo de alterações e cópia das fichas; as fichas do utilizador passam a ter o IndexedDB como fonte na troca (1.8) | Fichas, tema e calculadora preservados |
| 1.8 | Troca: v2 na raiz, v1 em `/v1/` | ✅ aprovada pelo RG e publicada em 2026-12-10 | Paridade funcional em Playwright |

## Fase 2 — Normalização da base farmacológica

| # | Tarefa | Estado | Critérios de aceitação |
|---|---|---|---|
| 2.1 | Esquema v2 (ver DATA_MODEL.md) e conversão v1 → v2 | ✅ conversão e teste (app/src/domain/esquema.ts); desde 17-12-2026 a app lê as fichas publicadas no esquema v2 (aprovado pelo RG) | Ida e volta sem perda; tudo "não validada" |
| 2.2 | "Informação não disponível ou não validada." em campos vazios | ✅ v2 · ✅ v1 | Nenhum campo vazio aparece em branco |
| 2.2b | Preencher o campo `vias` das 459 fichas a partir do relatório de vias deduzidas, revisto pelo RG | ⛔ revisão clínica | Aviso "sem vias" = 0 |
| 2.3 | Códigos ATC a partir de fonte oficial, com fonte e data | ✅ dados (459/459, não validados) · ⛔ revisão das escolhas pelo RG (`docs/revisoes/atc-2026-12-11.md`) | Cada código com proveniência |
| 2.4 | Fluxo de validação: estado por ficha, revisor, data | ✅ 12-12-2026 (campos `validada` + `revisor`) | Só o RG (ou revisor) marca "validada" |
| 2.5 | Importador da base de dados do Infarmed (ficheiro cedido) com revisão antes de alterar texto clínico | ⏳ depende do ficheiro | Diferenças mostradas antes de aplicar |

## Fase 3 — Verificador de interações

| # | Tarefa | Estado | Critérios de aceitação |
|---|---|---|---|
| 3.1 | Modelo de interação com mecanismo, consequência, recomendação, fonte e data | ✅ modelo e interface (`app/src/domain/verificador.ts`); mecanismo e recomendação vazios até haver fonte | Campos em falta mostram "não disponível ou não validada" |
| 3.2 | Duplicações terapêuticas (mesmo subgrupo/classe) | ✅ regra (ATC 5.º/4.º nível, lista fechada de classes) · ⛔ RG confirmar a lista de classes | Regra determinística testada |
| 3.3 | Associações contraindicadas e situações a monitorizar | ⛔ validação clínica | Só a partir de dados documentados |
| 3.4 | Classificação grave/moderada/ligeira/não determinada | ✅ mapeamento (D15) aplicado no verificador e na monografia · ⛔ 465 pares com gravidade diferente nos dois sentidos para harmonizar | — |
| 3.5 | Casos de referência validados por profissionais de saúde | ✅ 20 casos fixados em teste (`docs/revisoes/interacoes-2026-12-11.md`), aprovados pelo RG a 20-12-2026 | Lista revista pelo RG |

## Fase 4 — Calculadoras e comparador

| # | Tarefa | Estado | Critérios de aceitação |
|---|---|---|---|
| 4.1 | Cockcroft-Gault e CKD-EPI 2021 | ✅ (desde a Fase 0) | Casos de referência |
| 4.2 | IMC, CHA₂DS₂-VASc/CHA₂DS₂-VA, HAS-BLED, CURB-65, NEWS2 no separador Calculadoras, com versão, unidades, interpretação, limitações e referências | ✅ publicado e aprovado pelo RG em 2026-12-11 | Cada limite das tabelas publicadas testado dos dois lados; axe sem violações |
| 4.3 | Comparador de 2–3 medicamentos | ✅ separador Comparar e botão na ficha (`app/src/domain/comparador.ts`) | Mostra lado a lado os mesmos campos, com "não disponível" quando faltar |

## Fase 5 — Módulo institucional

Formulário institucional, preferenciais, protocolos, gestão editorial, histórico, exportação, aprovação; perfis visitante/editor/revisor/administrador. Exige autenticação real → depende da Fase 6. ⛔

## Fase 6 — Backend e preparação para IA

FastAPI + PostgreSQL; assistente com RAG, citações verificáveis, sem decisões autónomas, sem chaves no código público. ⛔
