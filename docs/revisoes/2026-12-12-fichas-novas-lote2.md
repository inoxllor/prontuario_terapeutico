# Fichas novas — lote 2 (2026-12-12)

DCI da lista do Prontuário Terapêutico 11.ª ed. que ainda não tinham ficha.
Todas escritas a partir da ficha técnica espanhola (AEMPS/CIMA), secções 4.1–4.8, consultada em 12-12-2026. **Nenhuma está validada**: falta conferir no RCM português (Infomed) e a revisão do RG.

| Ficha | Grupo / subgrupo | Fonte (CIMA, nreg, data da FT) | ATC (OMS) |
|---|---|---|---|
| Terbutalina | 5.1.1 | Terbasmin Turbuhaler 500 µg, 58859, 29-10-2024 | R03AC03 |
| Aprepitant | 2.7 | Aprepitant Sandoz 125/80 mg, 84781, 13-08-2026 | A04AD12 |
| Clorazepato dipotássico | 2.9.1 | Tranxilium 5, 10 e 15 mg, 48986, 03-07-2023 | N05BA05 |
| Cloropromazina | 2.9.2 | Largactil 100 mg comprimidos, 42934, 03-07-2023 | N05AA01 |
| Amissulprida | 2.9.2 | Amisulprida Normon 100 mg, 69796, 10-02-2025 | N05AL05 |

## Regras seguidas

- Marcas e apresentações ficam "(confirmar no Infomed)" / "(confirmar apresentações em Portugal)".
- Interações em `int` só com alvos do vocabulário de etiquetas ou DCI citadas na secção 4.5 do RCM. No aprepitant, a ciclosporina e o tacrolímus entram pela etiqueta `calcineurina` (o alvo "tacrolimus" apanharia também o tacrolímus tópico).
- `ir` no formato "ClCr a–b: …; <c: …" quando o RCM dá limiares (amissulprida).
- Sem `validada`/`revisor`: o estado aparece como não validado até o RG rever.

## Pontos para o RG conferir

- Terbutalina: só a forma inalada (Turbohaler); a forma injetável/oral não foi incluída.
- Aprepitant: o alvo "dexametasona" também liga à dexametasona oftálmica (pela primeira palavra da DCI); a redução de 50% aplica-se à dexametasona oral.
- Clorazepato: o ajuste na insuficiência renal é qualitativo (reduzir a dose), por isso a calculadora não destaca escalão.
- Cloropromazina: a FT espanhola contraindica a associação com citalopram e escitalopram (QT).
- Levomepromazina fica para o próximo lote.
