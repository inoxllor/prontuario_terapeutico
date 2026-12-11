# Códigos ATC: método (tarefa 2.3)

Decisões: D16 (fonte, escolha do RG) e D17 (regra de escolha). Formato: `DATA_MODEL.md`, secção "Códigos ATC".

## Fontes

| Fonte | Uso | Data |
|---|---|---|
| Índice ATC/DDD da OMS, https://atcddd.fhi.no/atc_ddd_index/ | Fonte de cada código e do nome da substância | Índice atualizado em 2026-01-20; consultado em 2026-12-10/11 |
| EMA, ficheiro "Medicines" (https://www.ema.europa.eu/en/medicines/download-medicine-data) | Cruzamento: medicamentos de autorização centralizada com a mesma substância e o código ATC que a EMA lhes atribui | Ficheiro gerado em 2026-12-10 |
| Infarmed, lista CHNM de medicamentos autorizados (ficheiro enviado pelo RG) | Só referência de nomes: a lista não tem coluna ATC, por isso não confirma códigos | 2026-12-10 |

Termos de uso da OMS: citar o WHO Collaborating Centre for Drug Statistics Methodology; sem uso comercial; sem alterar o conteúdo. Os códigos e nomes são copiados sem alteração e a fonte aparece em cada ficha. As consultas respeitaram o `Crawl-Delay: 10` do site (1 pedido a cada 10 s).

## Passos

1. Cada ficha foi associada ao nome da substância em inglês (DCI/INN), tal como a OMS o escreve: `scripts/atc/termos.txt`.
2. Pesquisa por nome no índice da OMS (uma página de resultados por termo).
3. Escolha automática: os códigos cujo nome na OMS é exatamente a substância e que pertencem ao âmbito da ficha: via indicada no nome da ficha (vaginal → G, tópico → D, oftálmico → S01, nasal → R01, inalada → R03, intestinal → A07) ou, sem via indicada, o grupo do Prontuário (p. ex. grupo 1 → J e P; grupo 3 → C).
4. Escolha manual, justificada em `scripts/atc/escolhas.json` e na nota da ficha, quando a regra dava zero ou vários códigos, nas associações (p. ex. amoxicilina + ácido clavulânico → J01CR02), insulinas (A10AB rápida, A10AC intermédia, A10AE lenta), vacinas, formas sistémicas vs. tópicas, e quando a OMS só tem 4.º nível (ferro parentérico B03AC, sais de reidratação oral A07CA).
5. Cruzamento com a EMA: para cada ficha, os medicamentos autorizados cuja substância (ou associação) é a mesma. `concordaEma` = true se algum tem um dos códigos escolhidos; false se nenhum tem (a nota mostra o código da EMA); null se a substância não tem autorização centralizada.

## Resultado (2026-12-11)

- 459/459 fichas com código; 17 com mais de um código (formas ou usos diferentes, explicados na nota).
- EMA: 97 coincidem, 10 diferentes (explicados na nota: outra forma/via ou código antigo de 4.º nível na EMA), 352 sem produto na EMA.
- Todos os códigos estão **não validados**. Revisão: `docs/revisoes/atc-2026-12-11.md` (as escolhas manuais aparecem primeiro).

## Atualizar

A OMS publica alterações uma vez por ano (janeiro). Para atualizar: repetir a pesquisa com os mesmos termos, comparar com `atc.json` e mudar `fonte.atualizadoEm` e `fonte.obtidoEm`. Qualquer código alterado volta a "não validado".
