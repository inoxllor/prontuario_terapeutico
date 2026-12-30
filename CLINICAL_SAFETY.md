# Segurança clínica

O Prontuário é uma ferramenta de consulta. Não é uma publicação oficial do Infarmed, não é um dispositivo médico certificado e não toma decisões terapêuticas. A validação científica e clínica depende de revisão humana qualificada.

## Estado atual do conteúdo

- Só estão validadas as fichas com `validada` e `revisor` preenchidos pelo RG (D34). As restantes têm de ser confirmadas no RCM em vigor antes de prescrever.
- O número de fichas, o estado de cada uma e as que não têm fonte estão em `docs/cobertura/cobertura.md`, atualizado pela reconciliação semanal.
- Os códigos ATC vêm do índice da OMS, cruzados com a EMA, e estão **não validados** (`atc.json`, relatório em `docs/revisoes/atc-2026-12-11.md`).
- O Infomed e a EMA são lidos por scripts (D31, D59). A leitura automática não substitui a confirmação por uma pessoa.

## Regras para quem desenvolve (pessoas ou IA)

1. Não inventar informação farmacológica, interações, fontes, validações ou resultados de testes.
2. Não alterar texto clínico sem pedido explícito; alterações clínicas vão em PR próprio, com a fonte.
3. Sem informação verificada, mostrar "Informação não disponível ou não validada." (a partir da Fase 2).
4. Nunca inferir segurança da ausência de dados: o verificador de interações e a calculadora renal dizem-no explicitamente (testado em `tests/e2e/app.spec.mjs`).
5. Nunca apresentar dados antigos como atuais: a data dos dados e a origem (rede ou cópia local) estão visíveis desde a versão 1.2.
6. Não recolher dados de doentes. Os valores da calculadora ficam só no navegador e não são enviados a lado nenhum.
7. Funcionalidades de decisão clínica individualizada (calculadoras de risco, alertas novos) só são ativadas depois de aprovadas pelo RG; avaliar enquadramento regulamentar (Regulamento (UE) 2017/745) antes de as disponibilizar como apoio à decisão.

## Salvaguardas existentes

| Risco | Salvaguarda | Verificação |
|---|---|---|
| Ficha mal formada mostra informação errada ou parte a página | `npm run validar` no CI | `tests/unit/dados.test.mjs` |
| HTML/JS injetado por importação de JSON | Escape de todo o texto; RCM só `https://` | Teste Playwright de XSS |
| Erro de cálculo de ClCr/TFGe | Fórmulas publicadas; casos de referência | Testes Playwright da calculadora |
| Falsa segurança no verificador | Aviso "Ausência de alerta não garante ausência de interação" | Teste Playwright |
| Dados antigos apresentados como atuais (offline) | Aviso com a data da cópia local; aviso de lista incompleta | `tests/e2e/pwa.spec.mjs` |
| Falsa segurança no ajuste renal | Aviso quando nenhum escalão corresponde | Teste Playwright |

## Pendentes de validação pelo RG

- Casos de referência clínicos para o verificador de interações (Fase 3): 20 casos aprovados pelo RG em 2026-12-20 (`docs/revisoes/interacoes-2026-12-11.md`).
- Fonte para códigos ATC: decidida (D16). Falta rever as escolhas dos códigos (relatório `docs/revisoes/atc-2026-12-11.md`, começar pelas marcadas "manual").
- Casos de referência clínicos para as calculadoras (Fase 4): testes feitos a partir das tabelas publicadas (`tests/unit/v2/escalas.test.ts`); casos e textos de interpretação aprovados pelo RG em 2026-12-11.

## Decisões de validação tomadas pelo RG

- 2026-12-10: gravidade 3 "Evitar" → grave, 2 "Ajustar/vigiar" → moderada, 1 "Menor" → ligeira (D15).
- 2026-12-10: códigos ATC a partir do índice ATC/DDD da OMS, cruzados com a informação de produto da EMA (D16).

## Fontes de referência

| Fonte | Uso | Endereço |
|---|---|---|
| CIMA (AEMPS, Espanha) | Ficha técnica: fonte principal da posologia (D59). Não prova AIM, comercialização ou disponibilidade em Portugal | https://cima.aemps.es/ |
| Infomed (Infarmed) | RCM em vigor dos medicamentos com AIM em Portugal | https://extranet.infarmed.pt/INFOMED-fo/ |
| Infarmed: lista de medicamentos com autorização de utilização excecional (AUE) e com código hospitalar (CHNM) | Confirmar se um medicamento sem AIM está disponível em Portugal ao abrigo de AUE, e o seu código hospitalar | https://app10.infarmed.pt/pt/medicamentos/uso_humano/chnm/lista_med_aex_aue.php |
| Formulário Nacional de Medicamentos | Uso hospitalar | https://extranet.infarmed.pt/fnm-fo/ |
| Índice ATC/DDD da OMS (WHOCC) | Códigos ATC (referir a fonte; sem uso comercial) | https://atcddd.fhi.no/atc_ddd_index/ |
| EMA: informação de produto | RCM em português dos medicamentos de AIM centralizada; cruzamento dos ATC | https://www.ema.europa.eu/pt/medicines |

O índice da OMS e a EMA estão acessíveis a partir do ambiente de desenvolvimento desde 2026-12-10 (usados na tarefa 2.3); `app10.infarmed.pt` redireciona para `app.infarmed.pt`, que continua bloqueado (a lista CHNM foi enviada pelo RG e não tem coluna ATC). O que for importado guarda sempre a fonte e a data.
