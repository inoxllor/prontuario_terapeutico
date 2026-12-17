# Fichas por bot: associações a partir dos componentes e RCM da EMA — 17-12-2026

Primeira execução dos bots de D28 (o workflow `fichas-associacoes-ema.yml` repete-a todos os meses). Nada validado.

## Associações montadas a partir dos componentes (38)

Cada componente tem ficha com a mesma via (sistémica para associações sistémicas; a mesma via local para pele, olho, nariz, ouvido e vagina; mesmo grupo nos anti-hemorroidários). Contraindicações, precauções, interações (texto e estruturadas), efeitos adversos, gravidez e aleitamento são os dos componentes, identificados; indicação, posologia e ajustes ficam «consultar o RCM da associação». As associações sistémicas com doses fixas podem ter contraindicações próprias que não estão nas fichas dos componentes: ver o RCM antes de validar.

| Ficha | DCI | Subgrupo |
|---|---|---|
| lidocaina-adrenalina | Lidocaína + adrenalina | 2.2 |
| mepivacaina-adrenalina | Mepivacaína + adrenalina | 2.2 |
| paracetamol-tiocolquicosido | Paracetamol + tiocolquicosido | 2.3.1 |
| acido-acetilsalicilico-paracetamol-acido-ascorbico | Ácido acetilsalicílico + paracetamol + ácido ascórbico | 2.10 |
| paracetamol-acido-ascorbico | Paracetamol + ácido ascórbico | 2.10 |
| hidroclorotiazida-espironolactona | Hidroclorotiazida + espironolactona | 3.4.1.6 |
| enalapril-lercanidipina | Enalapril + lercanidipina | 3.4.2.1 |
| perindopril-amlodipina | Perindopril + amlodipina | 3.4.2.1 |
| amlodipina-valsartan | Amlodipina + valsartan | 3.4.2.2 |
| amlodipina-valsartan-g3 | Amlodipina + valsartan | 3.4.3 |
| enalapril-lercanidipina-g3 | Enalapril + lercanidipina | 3.4.3 |
| felodipina-ramipril | Felodipina + ramipril | 3.4.3 |
| perindopril-amlodipina-g3 | Perindopril + amlodipina | 3.4.3 |
| atenolol-clorotalidona | Atenolol + clorotalidona | 3.4.4.2.1 |
| sinvastatina-ezetimiba | Sinvastatina + ezetimiba | 3.7 |
| sulfato-ferroso-acido-folico | Sulfato ferroso + ácido fólico | 4.1.1 |
| acido-acetilsalicilico-dipiridamol | Ácido acetilsalicílico + dipiridamol | 4.3.1.4 |
| brometo-de-ipratropio-salbutamol | Brometo de ipratrópio + salbutamol | 5.1.1 |
| guaifenesina-salbutamol | Guaifenesina + salbutamol | 5.1.1 |
| brometo-de-ipratropio-salbutamol-g5 | Brometo de ipratrópio + salbutamol | 5.1.2 |
| carbocisteina-sobrerol | Carbocisteína + sobrerol | 5.2.2 |
| loperamida-simeticone | Loperamida + simeticone | 6.3.2.2.1 |
| loperamida-simeticone-g6 | Loperamida + simeticone | 6.3.2.2.3 |
| dutasterida-tansulosina | Dutasterida + tansulosina | 7.4.2.1 |
| metilprednisolona-lidocaina | Metilprednisolona + lidocaína | 8.2.2 |
| glibenclamida-metformina | Glibenclamida + metformina | 8.4.2 |
| estradiol-levonorgestrel | Estradiol + levonorgestrel | 8.5.1.1 |
| diclofenac-misoprostol | Diclofenac + misoprostol | 9.1.2 |
| acido-alendronico-colecalciferol | Ácido alendrónico + colecalciferol | 9.6.2 |
| carbonato-de-calcio-colecalciferol | Carbonato de cálcio + colecalciferol | 11.3.2.1.1 |
| glucose-cloreto-de-sodio | Glucose + cloreto de sódio | 12.2.8 |
| betametasona-acido-salicilico | Betametasona + ácido salicílico | 13.3.1 |
| betametasona-calcipotriol | Betametasona + calcipotriol | 13.3.1 |
| betametasona-acido-fusidico | Betametasona + ácido fusídico | 13.6 |
| betametasona-clotrimazol | Betametasona + clotrimazol | 13.6 |
| miconazol-hidrocortisona | Miconazol + hidrocortisona | 13.6 |
| dexametasona-gentamicina | Dexametasona + gentamicina | 15.1.1 |
| prednisolona-cloranfenicol | Prednisolona + cloranfenicol | 15.1.1 |

190 associações ficaram de fora porque pelo menos um componente não tem ficha com a mesma via.

## RCM em português da EMA (3)

Só DCI em falta com medicamento centralizado **autorizado**, monocomponente e fora de subgrupos de uso local (a lista da EMA não diz a via: Quinsair inalado não serve para o colírio de levofloxacina, Neofordex oral não serve para a dexametasona tópica, Omidria intraocular não serve para o colírio de cetorolac, Qutenza adesivo não serve para a capsaicina creme). Excluído: cetoconazol (Ketoconazole Esteve só tem indicação na síndrome de Cushing; o subgrupo 1.2 é de antifúngicos).

| Ficha | DCI | RCM |
|---|---|---|
| aliscireno | Aliscireno | [PDF](https://www.ema.europa.eu/pt/documents/product-information/rasilez-epar-product-information_pt.pdf) |
| ganirrelix | Ganirrelix | [PDF](https://www.ema.europa.eu/pt/documents/product-information/orgalutran-epar-product-information_pt.pdf) |
| degarrelix | Degarrelix | [PDF](https://www.ema.europa.eu/pt/documents/product-information/firmagon-epar-product-information_pt.pdf) |

O texto das secções 4.1–4.9 está em `docs/revisoes/ema/2026-12-17-secoes-ema.json.gz`; o tradutor Gemini resume-o como faz com o da CIMA.
