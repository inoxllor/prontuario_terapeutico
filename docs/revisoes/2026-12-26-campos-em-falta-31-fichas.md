# Campos em falta em 31 fichas validadas (26-12-2026)

Pedido do RG (26-12-2026), na sequência do PR #152. Só foram escritos campos que estavam vazios (`prec`, `intx`, `al`) e acrescentada a proveniência em `fonte`; nenhum outro texto clínico, interação estruturada (`int`) ou dose foi alterado. **Os campos novos não foram revistos por humano.** `validada` e `revisor` ficam como estavam; a `fonte` de cada ficha diz que campos não estão validados.

Fonte: RCM português do Infomed quando havia um adequado à ficha; se não, a FT que a ficha já cita. Texto das secções usadas em `docs/revisoes/{infomed,cima,ue}/2026-12-26-secoes-campos-em-falta.json.gz`.

## Para o RG decidir

Contradições entre a ficha atual e a fonte agora lida. Nada disto foi alterado.

### Prioritárias

1. **Arteméter + lumefantrina, QT.** O RCM (Fluminoc, 4.3 e 4.5; o do Airalam diz o mesmo) contraindica fármacos que prolongam o QTc. Na ficha, `int` tem `qt` com gravidade 2 (vigiar) e `ci` não refere esta associação. Proposta: gravidade 3 e completar `ci`.
2. **Arteméter + lumefantrina, CYP2D6 e outras contraindicações.** O RCM contraindica também substratos do CYP2D6 (flecainida, metoprolol, imipramina, amitriptilina, clomipramina), arritmias sintomáticas, bradicardia relevante, insuficiência cardíaca com fração de ejeção reduzida, hipocaliemia e hipomagnesemia. Faltam em `ci` e `int`.
3. **Clemastina, gravidez.** `gr` diz «Usar só se necessária»; o RCM do Tavégyl diz que não deve ser administrada durante a gravidez.
4. **Arteméter + lumefantrina, ligação.** O `rcm` (FT do Riamet na CIMA, registo 63764) devolve erro 404. Alternativa: https://extranet.infarmed.pt/INFOMED-fo/download-ficheiro.xhtml?med_id=586193&tipo_doc=rcm

### Outras

- **Sulfassalazina, gravidez:** `gr` diz «Utilizável (com ácido fólico 5 mg)»; o RCM diz só se estritamente necessário e não indica essa dose na secção 4.6.
- **Sucralfato, gravidez:** `gr` diz «Utilizável»; o RCM limita a situações estritamente necessárias.
- **Gluconato de cálcio, gravidez:** `gr` diz «Utilizável»; o RCM diz não usar, exceto se a situação clínica o exigir, com vigilância da calcemia.
- **Ampicilina, gravidez:** `gr` diz «Pode ser usada»; o RCM do Hiperbiótico diz só quando claramente necessário. A FT espanhola é mais permissiva.
- **Ampicilina, mononucleose:** o RCM português diz que o exantema não contraindica uso futuro; a FT espanhola não recomenda ampicilina na mononucleose. O texto segue o RCM português.
- **Ivermectina + varfarina:** a interação está em `int` (gravidade 1), mas não consta do RCM do Ivergalen.
- **Ácido ursodesoxicólico, aleitamento:** o RCM do Ursofalk é tranquilizador; a FT espanhola do Ursobilane manda interromper a amamentação. Nota deixada no campo.
- **Fosfato de potássio, aleitamento:** a FT citada (sal dipotássico) é omissa; usou-se o RCM do sal monopotássico, identificado no texto.
- **Desmopressina injetável, aleitamento:** a recomendação de leite artificial vem da FT espanhola; o RCM português do DDAVP injetável é omisso.
- **Emulsão lipídica:** a informação do Intralipid refere-se à nutrição parentérica, não ao uso como antídoto.
- **Anticorpos antidigoxina:** sem RCM no Infomed, FT na CIMA nem RCM na EMA; usou-se o rótulo dos EUA. Se o RG não aceitar esta fonte, retirar o campo.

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
| `artemeter-lumefantrina` | `intx`, `al` | RCM PT Fluminoc 20 mg + 120 mg comprimido (MED ID 586193) |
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
| `clemastina` | `al` | RCM PT Tavégyl 1 mg comprimido (MED ID 8300) |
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
