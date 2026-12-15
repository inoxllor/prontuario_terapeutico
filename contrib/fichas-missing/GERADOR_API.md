# Gerador assistido de rascunhos de monografias

Script: `scripts/enriquecer-monografia.mjs` (Node.js >=20, sem dependências).

## Exemplo

```bash
node scripts/enriquecer-monografia.mjs \
  --dci "metformina" --atc "A10BA02" --grupo 8 \
  --sub "Antidiabéticos" --out "contrib/fichas-missing/metformina.rascunho.json"
```

O grupo/subgrupo são metadados da classificação terapêutica portuguesa e **não são inferidos do ATC**. Confirma-os em `index.html`/classificação do projeto. Se forneceres `--cod`, o código tem de existir em `PT.subs`; `npm run validar` confirma isso.\n\n`--dci` é sempre a DCI portuguesa e mantém-se como `dci`/identidade da ficha. `--nome-internacional` e `--sinonimo-api` (repetível; aceita também vários termos separados por `;`) servem **apenas** para pesquisar RxNav e openFDA. O script tenta todos os termos e regista cada tentativa e o termo associado aos resultados no sidecar `.sources.json`. Não substitui a DCI portuguesa nem altera o identificador local. Exemplo:

O script consulta:
- CIMA/AEMPS por código ATC;
- RxNav por nome e RxClass para relações ATC disponíveis;
- openFDA Drug Label por nome genérico.

Produz dois ficheiros:
- `*.rascunho.json`: objeto com a estrutura aceite pelo validador;
- `*.rascunho.sources.json`: estado das APIs, candidatos e secções regulamentares encontradas para revisão.

## Salvaguardas deliberadas

- Não consulta nem substitui o Infomed/EMA; a comercialização, marcas, apresentações e RCM em Portugal têm de ser confirmados nessas fontes.
- Não copia nem traduz automaticamente texto clínico das fontes espanholas/americanas para a ficha.
- Os campos clínicos começam por **"Confirmar no RCM em vigor."** e `int` fica vazio: ausência de resultado não significa ausência de risco nem ausência do medicamento. Uma pesquisa sem correspondência não prova que o medicamento não existe; confirma grafias, sinónimos e identificadores nas fontes oficiais.
- Não marca a ficha como validada, nem preenche revisor/data.
- Não escreve em `farmacos.json` ou `edicao/*.json`.
- O ficheiro de proveniência pode conter excertos regulamentares; deve ser revisto e não deve ser publicado sem verificar licenças/termos de reutilização.

## Validação

```bash
npm run validar
```

O validador verifica estrutura e consistência com a classificação local, não a correção clínica. Uma ficha estruturalmente válida continua a ser um rascunho não aprovado.
