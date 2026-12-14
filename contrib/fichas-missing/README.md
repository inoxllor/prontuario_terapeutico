# Fichas em falta — contribuição (CIMA + prioridades RCM)

Branch gerado automaticamente para as DCIs da 11.ª edição do Prontuário (dez. 2012) ainda sem monografia.

## Estado desta branch

Os ficheiros JSON completos (~1,5 MB no total) foram gerados na sessão de trabalho e estão disponíveis para download nos artefactos da conversa / para commit manual:

| Ficheiro | Conteúdo |
|----------|----------|
| `farmacos_com_ft_cima.json` | ~173 fichas com link FT CIMA |
| `farmacos_completos_grupos_1_18.json` | 936 fichas estruturadas (grupos 1–18) |
| `validacao_rcm_PRIORIDADE_ALTA.json` | ~198 DCIs prioritárias para validar no Infomed |
| `validacao_rcm_prioridades_grupos_1_18.json` | Todas as 936 com prioridade alta/média/baixa |
| `alta_links_cima.json` | 143 DCIs prioritárias com URL da FT CIMA |

## Avisos

- **NÃO VALIDADAS** para uso clínico em Portugal.
- Fonte oficial: **RCM no Infomed (Infarmed)**.
- CIMA = apoio (AEMPS, Espanha).
- Muitas DCIs de 2012 já não têm AIM em Portugal.

## Como integrar

1. Validar no [Infomed](https://extranet.infarmed.pt/INFOMED-fo/) as prioritárias.
2. Preencher monografias a partir do RCM PT.
3. Importar no site (Dados) ou copiar para `farmacos.json` / `edicao/gNN.json` só após revisão.

## CIMA — exemplos de links já obtidos

- Piperacilina — https://cima.aemps.es/cima/dochtml/ft/71287/FT_71287.html
- Cefoxitina — https://cima.aemps.es/cima/dochtml/ft/84251/FT_84251.html
- Amoxicilina + ácido clavulânico — https://cima.aemps.es/cima/dochtml/ft/50239/FT_50239.html
- Doxiciclina — https://cima.aemps.es/cima/dochtml/ft/47077/FT_47077.html
- Azitromicina, Claritromicina, Ciprofloxacina, Fluconazol, Fosfomicina, Valaciclovir, Metformina, Ibuprofeno, etc.

Total aproximado com FT CIMA nesta geração: **~173 fichas**.
