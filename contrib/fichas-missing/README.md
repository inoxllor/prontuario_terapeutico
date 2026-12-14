# Fichas em falta — contribuição automática (CIMA)

Este diretório contém fichas geradas automaticamente para as DCIs da 11.ª edição do Prontuário (dez. 2012) que ainda não tinham monografia no projeto.

## Ficheiros

| Ficheiro | Descrição |
|----------|-----------|
| `farmacos_com_ft_cima.json` | Fichas com link para Ficha Técnica na CIMA (AEMPS) — as mais úteis para começar |
| `farmacos_completos_grupos_1_18.json` | Conjunto completo (grupos 1–18), incluindo placeholders |
| `validacao_rcm_PRIORIDADE_ALTA.json` | Lista prioritária para validar no Infomed |
| `validacao_rcm_prioridades_grupos_1_18.json` | Todas as DCIs com prioridade alta/média/baixa |

## Avisos importantes

- **NÃO VALIDADAS** clinicamente para uso em Portugal.
- A fonte oficial de referência do projeto continua a ser o **RCM no Infomed (Infarmed)**.
- A CIMA (Espanha) foi usada como apoio; o texto clínico de muitas fichas é genérico de classe ou placeholder.
- Muitas DCIs da lista de 2012 já não têm AIM ativa em Portugal.
- Antes de importar para `farmacos.json` ou `edicao/`, confirmar no Infomed e preencher/rever o conteúdo.

## Como importar (teste local)

1. No site: separador **Dados** → importar JSON
2. Ou copiar entradas selecionadas para `farmacos.json` e fazer commit após revisão

## Próximos passos sugeridos

1. Validar no Infomed as ~198 DCIs de prioridade alta
2. Preencher monografias a partir do RCM português
3. Integrar apenas fichas revistas em `edicao/gNN.json` ou `farmacos.json`
