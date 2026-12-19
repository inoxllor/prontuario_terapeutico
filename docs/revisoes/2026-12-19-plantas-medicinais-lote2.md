# Plantas medicinais — lote 2 (grupo 21, monografias HMPC/EMA), 19-12-2026

Pedido do RG (19-12-2026): mais plantas medicinais depois do lote de fichas. O grupo 21 (D21) tinha 3 fichas redigidas à mão (hipericão, valeriana, ginkgo).

Método novo, para poupar créditos (CLAUDE.md, D26): `scripts/ema/hmpc.py` abre a página de cada planta na EMA, escolhe a monografia final da UE em vigor (a revisão mais recente, nunca rascunhos nem versões substituídas), extrai as secções 4.1–4.9 do PDF em inglês e cria uma ficha `rascunho-hmpc` sem texto clínico. O texto fica em `docs/revisoes/ema/2026-12-19-secoes-hmpc.json.gz`, e o tradutor Gemini (`gemini-traducao.yml`, diário) passa a traduzir e resumir também estas fichas (origem `hmpc`), com a instrução de separar «Uso bem estabelecido» de «Uso tradicional» e de dizer a que preparação se refere cada dose. O resultado chega num PR `traducao-automatica` para revisão. Nada fica validado; marcas e apresentações ficam «a confirmar no Infomed».

ATC: 7 plantas têm código próprio no índice da OMS (sene A06AB06, castanheiro-da-índia C05CX03, pilriteiro C01EB04, cimicífuga G02CX04, hera R05CA12, agnocasto G02CX03, lavanda N05BX05). As outras 15 não têm (pesquisa em atcddd.fhi.no, 19-12-2026).

## Fichas criadas (22; total 1189)

| Planta | Monografia | Fonte | Notas |
|---|---|---|---|
| Camomila (Matricaria recutita L., flor) | EMA/HMPC/55843/2011 | [PDF](https://www.ema.europa.eu/en/documents/herbal-monograph/final-european-union-herbal-monograph-matricaria-recutita-l-flos-first-version_en.pdf) | |
| Sene (Cassia senna L., folha) | EMA/HMPC/625849/2015 | [PDF](https://www.ema.europa.eu/en/documents/herbal-monograph/final-european-union-herbal-monograph-senna-alexandrina-mill-cassia-senna-l-cassia-angustifolia-vahl-folium-revision-1_en.pdf) | |
| Equinácea (Echinacea purpurea (L.) Moench, parte aérea fresca) | EMA/HMPC/48704/2014 Corr 1 | [PDF](https://www.ema.europa.eu/en/documents/herbal-monograph/final-european-union-herbal-monograph-echinacea-purpurea-l-moench-herba-recens_en.pdf) | |
| Gengibre (Zingiber officinale Roscoe, rizoma) | EMA/HMPC/885789/2022 | [PDF](https://www.ema.europa.eu/en/documents/herbal-monograph/final-european-union-herbal-monograph-zingiber-officinale-roscoe-rhizoma-revision-1_en.pdf) | |
| Alcaçuz (Glycyrrhiza glabra L., raiz) | EMA/HMPC/108399/2024 | [PDF](https://www.ema.europa.eu/en/documents/herbal-monograph/final-european-union-herbal-monograph-glycyrrhiza-glabra-l-glycyrrhiza-inflata-bat-glycyrrhiza-uralensis-fisch-radix-revision-1_en.pdf) | |
| Uva-ursina (Arctostaphylos uva-ursi (L.) Spreng., folha) | EMA/HMPC/750269/2016 | [PDF](https://www.ema.europa.eu/en/documents/herbal-monograph/final-european-union-herbal-monograph-arctostaphylos-uva-ursi-l-spreng-folium-revision-2_en.pdf) | |
| Pilriteiro (Crataegus spp., folha e flor) | EMA/HMPC/159075/2014 | [PDF](https://www.ema.europa.eu/en/documents/herbal-monograph/final-european-union-herbal-monograph-crataegus-spp-folium-cum-flore_en.pdf) | |
| Passiflora (Passiflora incarnata L., parte aérea) | EMA/HMPC/669740/2013 | [PDF](https://www.ema.europa.eu/en/documents/herbal-monograph/final-community-herbal-monograph-passiflora-incarnata-l-herba_en.pdf) | |
| Melissa (Melissa officinalis L., folha) | EMA/HMPC/196745/2012 | [PDF](https://www.ema.europa.eu/en/documents/herbal-monograph/final-community-herbal-monograph-melissa-officinalis-l-folium_en.pdf) | |
| Lúpulo (Humulus lupulus L., flor) | EMA/HMPC/682384/2013 | [PDF](https://www.ema.europa.eu/en/documents/herbal-monograph/final-community-herbal-monograph-humulus-lupulus-l-flos-revision-1_en.pdf) | |
| Cimicífuga (Cimicifuga racemosa (L.) Nutt., rizoma) | EMA/HMPC/48745/2017 | [PDF](https://www.ema.europa.eu/en/documents/herbal-monograph/final-european-union-herbal-monograph-cimicifuga-racemosa-l-nutt-rhizome-revision-1_en.pdf) | |
| Alcachofra (Cynara cardunculus L., folha) | EMA/HMPC/194014/2017 | [PDF](https://www.ema.europa.eu/en/documents/herbal-monograph/final-european-union-herbal-monograph-cynara-cardunculus-l-syn-cynara-scolymus-l-folium_en.pdf) | |
| Hera (Hedera helix L., folha) | EMA/HMPC/325716/2017 | [PDF](https://www.ema.europa.eu/en/documents/herbal-monograph/final-european-union-herbal-monograph-hedera-helix-l-folium-revision-2_en.pdf) | |
| Pelargónio (Pelargonium sidoides DC, raiz) | EMA/HMPC/648100/2022 | [PDF](https://www.ema.europa.eu/en/documents/herbal-monograph/final-european-union-herbal-monograph-pelargonium-sidoides-dc-pelargonium-reniforme-curt-radix-revision-2_en.pdf) | |
| Rodiola (Rhodiola rosea L., rizoma e raiz) | EMA/HMPC/24177/2023 | [PDF](https://www.ema.europa.eu/en/documents/herbal-monograph/final-european-union-herbal-monograph-rhodiola-rosea-l-rhizoma-et-radix-revision-1_en.pdf) | |
| Alho (Allium sativum L., bolbo) | EMA/HMPC/7685/2013 | [PDF](https://www.ema.europa.eu/en/documents/herbal-monograph/final-european-union-herbal-monograph-allium-sativum-l-bulbus_en.pdf) | |
| Garra-do-diabo (Harpagophytum procumbens DC, raiz) | EMA/HMPC/627057/2015 | [PDF](https://www.ema.europa.eu/en/documents/herbal-monograph/final-european-union-herbal-monograph-harpagophytum-procumbens-dc-andor-harpagophytum-zeyheri-decne-radix_en.pdf) | |
| Agnocasto (Vitex agnus-castus L., fruto) | EMA/HMPC/606742/2017 | [PDF](https://www.ema.europa.eu/en/documents/herbal-monograph/final-european-union-herbal-monograph-vitex-agnus-castus-l-fructus-revision-1_en.pdf) | |
| Lavanda, óleo essencial (Lavandula angustifolia Mill.) | EMA/HMPC/143181/2010 | [PDF](https://www.ema.europa.eu/en/documents/herbal-monograph/final-community-herbal-monograph-lavandula-angustifolia-miller-aetheroleum_en.pdf) | |
| Curcuma (Curcuma longa L., rizoma) | EMA/HMPC/329755/2017 | [PDF](https://www.ema.europa.eu/en/documents/herbal-monograph/final-european-union-herbal-monograph-curcuma-longa-l-rhizoma-revision-1_en.pdf) | |
| Tomilho (Thymus vulgaris L., parte aérea) | EMA/HMPC/342332/2013 | [PDF](https://www.ema.europa.eu/en/documents/herbal-monograph/final-community-herbal-monograph-thymus-vulgaris-l-and-thymus-zygis-l-herba_en.pdf) | |
| Castanheiro-da-índia (Aesculus hippocastanum L., semente) | EMA/HMPC/628242/2018 | [PDF](https://www.ema.europa.eu/en/documents/herbal-monograph/european-union-herbal-monograph-aesculus-hippocastanum-l-semen-final-revision-1_en.pdf) | |
## Não incluídas

- **Ginseng, ispágula e saw palmetto (Serenoa repens):** já têm ficha na classificação do PT (2.13.1, 6.3.2.1.3 e 7.4.2.1). Não se duplicaram no grupo 21; a monografia HMPC pode servir para rever essas fichas.
- **Óleo essencial de hortelã-pimenta:** não encontrei a página da EMA pelo nome latino (`menthae-piperitae-aetheroleum`); fica para o próximo lote.

## Pontos de atenção para a revisão

- Várias monografias juntam duas colunas (uso bem estabelecido e uso tradicional); o PDF lê-se coluna a coluna e o resumo automático pode misturá-las. Confirmar cada dose na monografia.
- Interações (`int`) ficam vazias: entram depois pelo bot de interações (`gemini-interacoes.yml`) ou pela revisão. Alcaçuz (hipocaliemia), cimicífuga (hepatotoxicidade), sene (uso prolongado) e uva-ursina (duração máxima) têm advertências que pesam na prescrição.

Nada clínico fica validado sem o RG.
