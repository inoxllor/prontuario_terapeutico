# Registo de decisões técnicas

| # | Data | Decisão | Razão | Alternativas |
|---|---|---|---|---|
| D1 | 2026-12-10 | Migração incremental, não reescrita total | Dados e lógica clínica funcionam e não tinham testes; reescrever arriscaria regressões silenciosas em cálculos clínicos | Reescrita de raiz em React |
| D2 | 2026-12-10 | Testes primeiro, sobre a v1 | Os mesmos casos verificam depois a v2 (paridade) | Escrever testes só na v2 |
| D3 | 2026-12-10 | Node só como ferramenta de desenvolvimento; a v1 continua sem build | Não alterar a publicação no GitHub Pages nesta fase | Introduzir já o Vite |
| D4 | 2026-12-10 | Vitest 5 em vez de 3 | Vitest ≤ 4.1.10 tem vulnerabilidades críticas (tinypool, @vitest/mocker) | — |
| D5 | 2026-12-10 | Dados da v2 em `data/` servidos como ficheiros, não em `src/data/` | Atualizar dados sem recompilar; data de sincronização por ficheiro | Dados importados no bundle |
| D6 | 2026-12-10 | Sem backend até à Fase 5/6 | Tudo o que as Fases 1–4 pedem funciona localmente | FastAPI já |
| D8 | 2026-12-10 | A compilação da v2 não vai para o git; publicação por GitHub Actions | Evita ficheiros gerados no repositório | Commitar `v2/` compilado |
| D9 | 2026-12-10 | Vias de administração: campo `vias` explícito; sem ele, dedução só do texto da própria ficha, marcada como não validada | Pedido do RG; não inventar dados; o relatório permite validar e preencher | Preencher já o campo automaticamente |
| D10 | 2026-12-10 | TypeScript 7, React 19, Vite 8, Tailwind 4 | Versões estáveis atuais, sem vulnerabilidades conhecidas (`npm audit`) | — |
| D11 | 2026-12-10 | v1 e v2 partilham o armazenamento local (fichas, tema, calculadora) até à migração para IndexedDB | O utilizador pode alternar entre versões sem perder nada | Armazenamento separado |
| D12 | 2026-12-10 | Pesquisa aproximada (Fuse.js) só quando não há resultados exatos, e com aviso | Evitar que um erro de escrita leve à ficha errada sem o utilizador perceber | Misturar sempre resultados aproximados |
| D13 | 2026-12-10 | IndexedDB (via `idb`, ~1 KB) para favoritos, histórico, registo de alterações e cópia das fichas; as fichas do utilizador mantêm o localStorage como fonte enquanto a v1 existir | Manter a partilha com a v1 sem perder a rastreabilidade | Mudar já tudo para IndexedDB (a v1 deixaria de ver as fichas) |
| D14 | 2026-12-10 | Troca de versões só na publicação (montar-site): o repositório mantém a v1 na raiz | Nenhum ficheiro de dados muda de sítio; reverter é mudar uma linha do script | Mover a v1 para `v1/` no repositório |
| D7 | 2026-12-10 | PWA primeiro na v1 (tarefa 1.1) | Benefício offline imediato; manifest, ícones e lógica de sincronização reutilizáveis na v2 | Esperar pela v2 |
| D15 | 2026-12-10 | Gravidade das interações no esquema v2: 3 → grave, 2 → moderada, 1 → ligeira (validado pelo RG) | Vocabulário legível mantendo a escala original em `escalaV1` | Deixar "não determinada" até nova revisão |
| D16 | 2026-12-10 | Fonte dos códigos ATC (escolha do RG): índice ATC/DDD da OMS (WHOCC), depois cruzado com a informação de produto da EMA; base do Infarmed se vier a ser obtida. Cada código guarda fonte e data e fica "não validada" | Fonte de referência internacional, conferida com o RCM europeu | Esperar pela base do Infarmed |
| D17 | 2026-12-11 | Escolha dos códigos ATC por ficha: todos os códigos que a OMS dá à substância dentro do âmbito da ficha (via/forma da ficha, ou grupo do Prontuário); quando há mais do que um ou nenhum, escolha manual justificada (`scripts/atc/escolhas.json`). Código de 4.º nível só quando a OMS não tem 5.º (ferro parentérico B03AC, SRO A07CA). A lista CHNM do Infarmed não tem coluna ATC: serve só de referência de nomes | Não inventar códigos; cada escolha pode ser revista | Guardar todos os códigos da substância (muitos de outras vias) |
| D18 | 2026-12-11 | Calculadoras da Fase 4: CHA₂DS₂-VA (ESC 2024) mostrado como principal, com o CHA₂DS₂-VASc ao lado; NEWS2 com as duas escalas de SpO₂; CURB-65 aceita ureia em mmol/L ou mg/dL (7 mmol/L ≈ 42 mg/dL de ureia); os valores das escalas não se guardam; aviso "em revisão clínica" até o RG aprovar os textos | Recomendação europeia atual sem perder a escala clássica; unidades usadas em Portugal; não guardar dados do doente | Só CHA₂DS₂-VASc; guardar os valores como a calculadora renal |
| D19 | 2026-12-11 | Duplicação terapêutica = mesmo ATC de 5.º nível, mesmo subgrupo ATC de 4.º nível (exceto "outros", terminados em X) ou mesma classe de uma lista fechada de etiquetas; é um aviso para confirmar, sem gravidade | Regra determinística com fonte oficial (OMS) e poucos falsos alarmes; associações intencionais (dupla antiagregação) ficam visíveis mas com aviso | Usar o subgrupo do Prontuário (demasiado largo em vários grupos) |

## D20 — Revisão automática de PRs pelo Gemini Code Assist (12-12-2026)
O RG instalou o Gemini Code Assist (versão gratuita) no repositório para rever os PRs em paralelo com o Claude. Regras: as IA gratuitas só revêem e sugerem; não alteram texto clínico sem fonte citada; os merges continuam a ser só do RG. Instruções de revisão em `.gemini/styleguide.md`.
