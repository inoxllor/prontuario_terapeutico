# Auditoria de ajustes renais e hepáticos — 2026-12-16

## Âmbito e método

Revisão estática dos 22 ficheiros `edicao/g01.json` a `edicao/g22.json`, dos campos `pos`, `ir`, `ih`, `ped` e `prec`, e do módulo `app/src/domain/renal.ts`.

Esta revisão identifica pontos que exigem reconciliação com o RCM aplicável. Não constitui validação clínica, não substitui a leitura integral das fontes e não altera posologias.

## Achados técnicos

### 1. O parser renal não reconhece «TFGe» (corrigido em PR separada)

No `main`, `app/src/domain/renal.ts` usa a expressão `/\\b(TFG|eGFR)\\b/i` para detetar a métrica. A abreviatura portuguesa «TFGe» não corresponde a esta expressão e pode fazer com que um escalão baseado em TFGe seja comparado com a ClCr Cockcroft–Gault.

Correção proposta e testes: PR #66 — https://github.com/inoxllor/prontuario_terapeutico/pull/66. A correção ainda necessita de integração e execução dos testes.

### 2. A aplicação não tem motor de ajuste hepático equivalente

A revisão do módulo de domínio identificou cálculo renal, mas não um motor genérico de interpretação de escalões hepáticos (Child-Pugh, contraindicações por classe ou regras de dose). Os campos `ih` são apresentados como texto. Isto não é necessariamente um defeito: impede que regras hepáticas heterogéneas sejam convertidas automaticamente em recomendações sem validação.

Recomendação: manter os ajustes hepáticos como texto de fonte até existir uma estrutura validada por medicamento, apresentação e indicação.

## Casos de dados que exigem reconciliação documental

### A. Piperacilina + tazobactam — ajuste renal pediátrico

Ficheiro: `edicao/g01.json`; ficha: `piperacilina-tazobactam`.

O campo pediátrico contém «IR (ClCr ≤50; símbolo ilegível no HTML, a confirmar): 70/8,75 mg/kg 8/8 h». O próprio texto reconhece que o símbolo/limite da fonte não foi lido com segurança. Não deve ser tratado como pauta confirmada.

Ação: consultar o RCM da apresentação e concentração efetivamente aplicável; confirmar o limiar, a dose e o intervalo por idade/peso. Até confirmação, manter o aviso de incerteza e não automatizar o ajuste.

### B. Ertapenem — esquema de 500 mg em insuficiência renal

Ficheiro: `edicao/g01.json`; ficha: `ertapenem`.

O campo `ir` afirma «ClCr >30: sem ajuste; ≤30: não usar (dados insuficientes); hemodiálise: não usar (RCM)» e assinala que o esquema de 500 mg/24 h não consta do RCM UE consultado. É um alerta importante contra a importação automática de esquemas de outras jurisdições.

Ação: confirmar o RCM português atual e manter separadas as recomendações de outras jurisdições, se forem documentadas como provisórias.

### C. Dabigatrano — métricas renais distintas por população

Ficheiro: `edicao/g04.json`; ficha: `dabigatrano`.

O campo adulto `ir` usa ClCr, enquanto o campo pediátrico `ped` contém uma contraindicação por TFGe <50 mL/min/1,73 m². O parser renal da aplicação só recebe o campo `ir`; portanto, a contraindicação pediátrica não é capturada pelo mecanismo de escalões renais.

Ação: preservar a distinção entre população adulta e pediátrica. Não transferir a regra de TFGe pediátrica para adultos nem converter TFGe em ClCr. Avaliar, numa alteração funcional separada, se as contraindicações pediátricas devem surgir como alerta textual destacado.

### D. Amoxicilina — regime em hemodiálise

Ficheiro: `edicao/g01.json`; ficha: `amoxicilina`.

O campo `ir` contém pauta específica para ClCr 10–30, <10 e hemodiálise, incluindo doses suplementares antes/depois da sessão. Como se trata de um regime dependente da modalidade e do calendário da diálise, deve ser reconfirmado contra o RCM da apresentação e não reduzido a um único escalão numérico.

Ação: verificar a secção 4.2 do RCM aplicável e documentar claramente o momento da dose em relação à sessão.

## Limitações da auditoria

- A deteção automática de termos não prova que uma posologia esteja errada nem que esteja correta.
- Os campos de dados podem agregar fontes, apresentações, vias e populações diferentes; a reconciliação tem de ser feita por contexto.
- Não foi executada validação clínica independente nem conferida a versão atual de cada RCM para todos os medicamentos.
- A ausência de uma regra explícita em `ir`/`ih` não significa «sem ajuste».
- Não foram alterados dados clínicos.

## Próximas ações recomendadas

1. Integrar e testar a correção técnica da PR #66.
2. Rever os casos A–D com os RCM portugueses atuais e registar URL, data, secção 4.2, apresentação, via e população.
3. Criar testes de regressão para a separação ClCr/TFGe e para regras pediátricas que não podem ser confundidas com regras adultas.
4. Manter a insuficiência hepática como alerta textual até existir uma modelação estruturada e validada.
