# Auditoria sistemática da posologia — 2026-12-15

## Objetivo

Distinguir:
1. **Sem posologia no RCM**: só atribuir após consultar o RCM português em vigor, secção 4.2, para a apresentação, via e população em causa.
2. **Informação em falta na base**: o RCM PT contém posologia, mas o campo está vazio ou a monografia não existe na base ativa.
3. **Posologia registada, mas por validar**: há texto de dose, mas provém de fonte estrangeira/secundária/antiga ou ainda não foi comparado com o RCM PT.

Campo vazio não prova que o RCM não tenha posologia. Não preencher doses por inferência nem extrapolar entre formulações.

## Inspeção estrutural realizada

Foram inspecionadas as fichas base embutidas em `index.html` e os ficheiros `edicao/g01.json` a `edicao/g22.json`.

- Fichas com os quatro campos `pos`, `ir`, `ih` e `ped` vazios: **0 encontradas**.
- Fichas de edição com o campo de posologia de adulto `pos` vazio: **0 encontradas**.
- Nos 22 ficheiros de edição, os quatro campos estão estruturalmente preenchidos.

Isto não valida clinicamente o texto, nem garante que todas as apresentações/populações estejam cobertas. Se a interface mostrar «não disponível», deve registar-se o ID da ficha e reproduzir o caso: pode ser conteúdo não interpretável pelo resumo, versão local editada ou outro problema de apresentação.

## Lacunas documentais já registadas no repositório

### A. Fichas existentes sem fonte suficiente

`docs/revisoes/2026-12-11-rcm-resumo.md` documenta uma revisão de 459 fichas: 85 com RCM português da EMA, 361 com ficha técnica espanhola AEMPS/CIMA, 1 com RCM PT fornecido pelo revisor e 12 sem fonte acessível. O relatório regista 447 validadas pelo RG em 2026-12-12 e 12 não validadas por falta de fonte.

As 12 sem fonte acessível nesse lote:
- ampicilina
- flucloxacilina
- tinidazol
- artemeter-lumefantrina
- tiocolquicosido
- sucralfato
- propiltiouracilo
- nimesulida
- clemastina
- gluconato de cálcio
- anticorpos antidigoxina
- vacina da encefalite da carraça

**Ação:** confirmar identidade, apresentação e AIM em Portugal; procurar RCM PT atual no Infomed/EMA. Até existir fonte verificável, estado `FONTE_INSUFICIENTE`; não classificar como «sem posologia no RCM».

A revisão de 459 fichas não cobre automaticamente as 484 fichas ativas referidas na reconciliação de 14 de dezembro. As fichas adicionadas/alteradas depois do lote têm de ser reconciliadas individualmente.

### B. Monografias ausentes face ao PT 11.ª edição

`docs/revisoes/2026-12-14-reconciliacao.md` regista:
- 618 DCI simples sem ficha no respetivo grupo;
- 291 associações sem ficha;
- das 618 DCI simples, 70 têm ficha noutro grupo (possível diferença de arrumação/formulação).

A lista é editorial e baseia-se na edição de 2012; não prova AIM ou comercialização atual. Muitas entradas podem já não ter AIM em Portugal.

**Ação:** confirmar identidade, formulação, via, grupo e situação de AIM antes de procurar RCM ou criar monografia.

### C. Candidatos gerados para novas monografias

`docs/revisoes/farmacos_missing_completos_grupos_1_18.json` contém 935 registos gerados. A reconciliação de 14 de dezembro classificou-os como 38 já existentes com o mesmo ID, 30 cobertos no mesmo grupo por outro ID, 27 presentes noutro grupo, 40 repetidos na própria lista e 800 candidatos novos.

Os candidatos têm texto de posologia, mas as fontes/notas apontam para CIMA/AEMPS e/ou conhecimento clínico geral e exigem confirmação no RCM português. Texto presente não equivale a posologia validada nem autoriza importação direta.

**Ação:** usar os 800 candidatos novos como fila de pesquisa, após reconciliação com a base atual e confirmação da AIM; comparar a secção 4.2 do RCM PT antes de qualquer integração.

## Estados normalizados para a revisão

| Estado | Critério | Próximo passo |
|---|---|---|
| `PENDENTE_IDENTIDADE_AIM` | Identidade, formulação, via ou AIM PT não confirmadas | Confirmar no Infomed/EMA |
| `PENDENTE_RCM_PT` | Ficha existente, mas RCM PT aplicável não obtido | Obter RCM em vigor |
| `RCM_POSOLOGIA_CONFIRMADA` | Secção 4.2 PT comparada para a mesma formulação/via/população | Registar evidência, data e revisor |
| `BASE_INCOMPLETA` | RCM PT contém posologia ausente/incompleta na ficha | Propor atualização citando 4.2 |
| `RCM_SEM_POSOLOGIA_APLICAVEL` | RCM PT consultado e não estabelece posologia para aquele uso/população, ou declara não recomendado/sem dados | Registar âmbito e secção exata |
| `SEM_AIM_PT_CONFIRMADA` | Ausência/suspensão de AIM PT confirmada para a apresentação | Não apresentar dose como recomendação portuguesa |
| `FONTE_INSUFICIENTE` | Só existe fonte estrangeira, secundária, antiga ou incompleta | Manter não validada |

«Sem posologia no RCM» não é sinónimo de «sem AIM», «sem dados pediátricos», «não recomendado» ou «campo vazio». O estado deve identificar sempre apresentação, via e população.

## Registo mínimo de evidência por ficha

- ID, DCI, grupo/subgrupo;
- apresentação, concentração e via;
- população abrangida;
- URL oficial do RCM PT, titular/apresentação, versão/data e data de consulta;
- secção 4.2 (e 4.3/4.4 quando relevante);
- texto atual da base e conclusão da comparação;
- estado, revisor e data;
- proposta de alteração separada do texto de origem.

## Ordem de trabalho

1. Reconciliar a base ativa atual com o lote de 459 fichas revisto em 11–12 de dezembro; listar novas/alteradas.
2. Resolver as 12 fichas sem fonte, começando por confirmar AIM e apresentação PT.
3. Rever os 800 candidatos novos por grupo/prioridade, sem importação automática.
4. Rever DCI/associações sem monografia no PT 11.ª edição, confirmando relevância e AIM atual.
5. Reexecutar auditoria estrutural e verificar proveniência de todas as doses.

## Limitações

- A inspeção deteta campos vazios, não doses erradas/obsoletas nem cobertura incompleta por indicação ou formulação.
- A lista PT usada é a 11.ª edição (2012); não prova a situação regulatória atual.
- CIMA/AEMPS ou EMA não devem ser descritos como RCM português quando não o são.
- Esta auditoria não criou, corrigiu nem validou doses.
