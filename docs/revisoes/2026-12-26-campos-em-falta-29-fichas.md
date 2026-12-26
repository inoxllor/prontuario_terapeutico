# Campos em falta em 29 fichas validadas (26-12-2026)

Pedido do RG (26-12-2026), na sequência do PR #152. Das 31 fichas identificadas, arteméter + lumefantrina e clemastina são tratadas no PR #156, com a correção das contraindicações. Só foram escritos campos que estavam vazios (`prec`, `intx`, `al`) e acrescentada a proveniência em `fonte`; além disso, só mudaram os pontos decididos pelo RG (abaixo). Nenhuma dose foi alterada. **O RG reviu e aprovou os textos das 29 fichas em 26-12-2026, um a um.** A aprovação abrange só os campos novos e os pontos decididos; `validada` e `revisor` ficam como estavam.

Fonte: RCM português do Infomed quando havia um adequado à ficha; se não, a FT que a ficha já cita. Texto das secções usadas em `docs/revisoes/{infomed,cima,ue}/2026-12-26-secoes-campos-em-falta.json.gz`.

## Decisões do RG (26-12-2026)

| Ficha | Ponto | Decisão |
|---|---|---|
| Sulfassalazina | Gravidez | Seguir o RCM; manter o ácido fólico 5 mg, com a indicação de que não consta do RCM |
| Sucralfato | Gravidez | Seguir o RCM |
| Gluconato de cálcio | Gravidez | Seguir o RCM |
| Ampicilina | Gravidez | Juntar o RCM português e a FT espanhola |
| Ampicilina | Mononucleose | Acrescentar o aviso da FT espanhola |
| Ivermectina | Varfarina | Manter o alerta (gravidade 1), a dizer que não consta do RCM |
| Ácido ursodesoxicólico | Aleitamento | Só o RCM português |
| Desmopressina injetável | Aleitamento | Manter a FT espanhola, identificada |
| Anticorpos antidigoxina | Aleitamento | Aceitar o rótulo dos EUA, identificado |
| Fosfato de potássio | Aleitamento | Aceitar o RCM do sal monopotássico, identificado |
| Emulsão lipídica | Aleitamento | Dizer que a fonte se refere à nutrição parentérica |

## Fichas

| Ficha | Campos | Fonte |
|---|---|---|
| `ampicilina` | `prec`, `intx`, `al` | RCM PT Hiperbiótico 1000 mg pó para solução injetável (MED ID 4261) |
| `cefadroxil` | `prec` | FT CIMA nreg 55730 |
| `cefixima` | `prec` | RCM PT Neocef 400 mg comprimido revestido (MED ID 9597); FT CIMA nreg 60469 |
| `ceftazidima` | `prec` | RCM PT Alfagem 1000 mg pó para solução injetável ou para perfusão (MED ID 706925) |
| `moxifloxacina` | `intx` | RCM PT Avelox 400 mg comprimido revestido por película (MED ID 19258) |
| `albendazol` | `intx` | RCM PT Zentel 400 mg comprimido (MED ID 9424) |
| `ivermectina` | `intx` | RCM PT Ivergalen 3 mg comprimido (MED ID 690044) |
| `tiocolquicosido` | `al` | RCM PT Coltramyl 4 mg comprimido (MED ID 2115) |
| `suxametonio` | `al` | FT CIMA nreg 84088 |
| `cinarizina` | `al` | RCM PT Stugeron 25 mg comprimido (MED ID 8114) |
| `carbocisteina` | `al` | RCM PT Finatux 50 mg/ml xarope (MED ID 3414) |
| `sucralfato` | `al` | RCM PT Ulcermin 1000 mg comprimido (MED ID 8820) |
| `plantago-ovata` | `al` | FT CIMA nreg 56342 |
| `sulfassalazina` | `al` | RCM PT Salazopirina EN 500 mg comprimido gastrorresistente (MED ID 7714) |
| `acido-ursodesoxicolico` | `al` | RCM PT Ursofalk 500 mg comprimido revestido por película (MED ID 582526) |
| `tansulosina` | `al` | RCM PT Omnic 0.4 mg comprimido de libertação prolongada revestido por película (MED ID 38888) |
| `alfuzosina` | `al` | FT CIMA nreg 63605 |
| `citrato-de-potassio` | `al` | RCM PT Acalka 1080 mg comprimido de libertação modificada (MED ID 8921) |
| `propiltiouracilo` | `al` | SmPC HPRA (já citado) |
| `desmopressina` | `al` | FT CIMA nreg 65911, 68268, 61413, 78876 |
| `nimesulida` | `al` | RCM PT Aulin 100 mg comprimido (MED ID 713) |
| `gluconato-de-calcio` | `al` | RCM PT Gluconato de Cálcio 10% B. Braun 94 mg/ml solução injetável (MED ID 39636) |
| `fosfato-de-potassio` | `al` | RCM PT Fosfato Monopotássico Braun 136.13 mg/ml concentrado para solução para perfusão (MED ID 3635) |
| `leuprorrelina` | `al` | RCM PT Eligard 22.5 mg pó e solvente para solução injetável (MED ID 38818) |
| `ciclosporina` | `al` | RCM PT Sandimmun Neoral 100 mg cápsula mole (MED ID 7745) |
| `emulsao-lipidica` | `al` | FT CIMA nreg 43165 |
| `vacina-febre-amarela` | `al` | RCM PT Stamaril 1000 U/0.5 ml pó e veículo para suspensão injetável (MED ID 37487) |
| `vacina-encefalite-carraca` | `al` | RCM PT FSME-IMMUN 0,5 ml suspensão injetável (MED ID 37350) |
| `anticorpos-antidigoxina` | `al` | Rótulo EUA do DigiFab (DailyMed) |

## Conferência

Todos os números dos campos novos foram comparados com o texto da fonte. A única diferença é «500 mg» no cefadroxil, que identifica a cápsula da FT (nome do medicamento).
