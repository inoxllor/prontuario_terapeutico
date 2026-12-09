# Prontuário Clínico

Formulário de medicamentos para prática clínica em Portugal, inspirado no antigo Prontuário Terapêutico online do Infarmed (descontinuado). Não é uma publicação oficial.

**Acesso web:** https://inoxllor.github.io/prontuario_terapeutico/

## O que faz

- Índice por grupos farmacoterapêuticos (classificação do Despacho n.º 4742/2014).
- Pesquisa por DCI, nome comercial, grupo ou indicação.
- Monografias com indicações, posologia, ajuste renal e hepático, pediatria, contraindicações, precauções, efeitos adversos, interações e gravidez/aleitamento.
- Ligações ao RCM (Infomed) e ao Formulário Nacional de Medicamentos.
- Verificador de interações entre vários fármacos, que cruza as interações por DCI e por classe.
- Formulário para acrescentar ou editar fármacos, com exportação e importação em JSON.

## Onde ficam os dados

| Camada | Onde | Quem vê |
|---|---|---|
| Edição base | dentro de `index.html` | todos |
| Fármacos partilhados | `farmacos.json` neste repositório | todos (após commit) |
| Fármacos acrescentados na página | navegador de quem os acrescentou (localStorage) | só esse navegador |

Para tornar permanentes e partilhados os fármacos acrescentados na página: **Dados e exportação → Copiar JSON**, colar o conteúdo em `farmacos.json` e fazer commit. O ficheiro é uma lista de objetos com os campos:

```
id, dci, grupo (1–20), sub, marcas, apres, ind, pos, ir, ih, ped, gr, ci, prec, ea,
int: [["alvo(s)", "efeito", gravidade 1–3], ...], tags, fonte, notas
```

Os `tags` são as classes do fármaco (ex.: `aine, qt, serotoninergico`). Os alvos de cada interação podem ser uma DCI ou uma classe.

## Aviso

A edição base foi redigida a partir de informação clínica geral e deve ser confirmada no RCM em vigor antes de prescrever. Preços e comparticipação não estão incluídos.
