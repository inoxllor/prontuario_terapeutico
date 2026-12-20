# Ligação ao RCM nas fichas sem `rcm` — 20-12-2026

Pedido do RG (20-12-2026), para o critério da 3.0 «Monografias com fontes identificadas» (aviso «sem ligação ao RCM» = 0). Antes: 262 fichas sem `rcm`. Depois: 12.

## O que foi feito

- **210 fichas `rascunho-infomed`**: a `fonte` já indicava o RCM português usado (MED ID do Infomed). Recebem `rcm` = ligação direta ao PDF: `https://extranet.infarmed.pt/INFOMED-fo/download-ficheiro.xhtml?med_id=<MED ID>&tipo_doc=rcm` (não precisa de sessão; acesso automático autorizado pelo Infarmed, D31).
- **35 fichas** (associações montadas a partir dos componentes, flucloxacilina, nitrofurantoína e mefloquina): procurado no Infomed um medicamento autorizado e comercializado com a mesma substância, forma farmacêutica e via (mesma correspondência de `scripts/infomed/rcm.py`; marca de referência primeiro). Nas fichas não validadas, a `fonte` ganha a nota «Ligação ao RCM português de … (Infomed, MED ID …) acrescentada em 20-12-2026; o texto da ficha ainda não foi conferido com este RCM.». Nitrofurantoína (Furadantina MC) e mefloquina (Mephaquin Lactab), validadas, ligam ao RCM do mesmo medicamento já citado na `fonte`, sem outra alteração.
- **3 fichas** com medicamento de autorização centralizada cujo PDF não está no Infomed: amlodipina + valsartan (2 fichas, Exforge) e ácido alendrónico + colecalciferol (Adrovance) ligam ao RCM em português da EMA, com a mesma nota.
- **Propiltiouracilo** e **nimesulida** (validadas): `rcm` = o URL já citado na `fonte` (HPRA, EMA Anexo III).

Cada ligação foi descarregada uma vez para confirmar que devolve um PDF. Nenhum texto clínico foi alterado. A ligação não é validação: o RG continua a rever as fichas pelos lotes de revisão clínica.

## Ficam sem ligação (12) — decisão do RG

Validadas, redigidas «a partir de informação clínica geral» (não se acrescenta um RCM com que o texto não foi conferido sem o RG decidir):
tiocolquicosido (fonte EMA/PASS sem PDF de RCM), sucralfato, clemastina, gluconato de cálcio, anticorpos antidigoxina, vacina contra a encefalite da carraça.

Sem medicamento comercializado em Portugal no catálogo do Infomed de 17-12-2026:
tinidazol (já conhecido, sem FT adequada), paracetamol + ácido ascórbico, aliscireno + hidroclorotiazida, ácido acetilsalicílico + dipiridamol, guaifenesina + salbutamol, benzidamina + benzocaína.
