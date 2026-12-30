# Prontuário Clínico

Formulário de medicamentos para prática clínica em Portugal, inspirado no antigo Prontuário Terapêutico online do Infarmed (descontinuado). Não é uma publicação oficial.

**Acesso web:** https://inoxllor.github.io/prontuario_terapeutico/ (versão 2.0) · versão anterior: https://inoxllor.github.io/prontuario_terapeutico/v1/

## O que faz

- Índice por grupos farmacoterapêuticos (classificação do Despacho n.º 4742/2014).
- Pesquisa por DCI, nome comercial, grupo ou indicação.
- Índices com filtro: por grupo e subgrupo, e por segurança na gravidez, no aleitamento e em pediatria. As categorias destes três índices são deduzidas automaticamente do texto de cada ficha (campos `gr`, `al` e `ped`) e mostradas ao lado do texto; confirmar sempre no RCM.
- Monografias com indicações, posologia (com vias de administração), ajuste renal e hepático, pediatria, contraindicações, precauções, efeitos adversos, interações e gravidez/aleitamento.
- Árvore de subgrupos (códigos como 3.4.2.1) e, em cada grupo, a lista das DCI da 11.ª edição do Prontuário (dez. 2012) que ainda não têm monografia — um toque abre o formulário já preenchido com a DCI e o subgrupo.
- Fontes das monografias: a ficha técnica da [CIMA](https://cima.aemps.es/) (AEMPS, Espanha) é a fonte principal da posologia. O RCM português, no [Infomed](https://extranet.infarmed.pt/INFOMED-fo/), é confrontado sempre que exista e prevalece nas fichas-rascunho e nas DCI sem ficha. A CIMA não prova que um medicamento esteja autorizado ou disponível em Portugal. As regras e exceções estão nas [decisões técnicas](docs/DECISOES.md) (D31 e D59). Cada ficha pode guardar a ligação direta ao seu RCM; há também ligação ao Formulário Nacional de Medicamentos. Outras fontes de referência: [CLINICAL_SAFETY.md](CLINICAL_SAFETY.md#fontes-de-referência).
- Calculadora da função renal na posologia de cada ficha: ClCr por Cockcroft-Gault (peso real, ideal ou ajustado, escolha automática), TFGe CKD-EPI 2021 e TFGe absoluta; destaca o ajuste renal da ficha que corresponde ao doente.
- Tema claro, escuro ou automático.
- Instalável no telemóvel ou computador e utilizável sem ligação; indica sempre a data das fichas e avisa quando mostra a cópia local.
- Verificador de interações entre vários fármacos, que cruza as interações por DCI e por classe.
- Formulário para acrescentar ou editar fármacos, com exportação e importação em JSON.

## Onde ficam os dados

| Camada | Onde | Quem vê |
|---|---|---|
| Edição base | dentro de `index.html` e em `edicao/gNN.json` (um ficheiro por grupo) | todos |
| Fármacos partilhados | `farmacos.json` neste repositório | todos (após commit) |
| Fármacos acrescentados na página | navegador de quem os acrescentou (localStorage) | só esse navegador |

Para tornar permanentes e partilhados os fármacos acrescentados na página: **Dados e exportação → Copiar JSON**, colar o conteúdo em `farmacos.json` e fazer commit. O ficheiro é uma lista de objetos com os campos:

```
id, dci, grupo (1–20), sub, marcas, apres, ind, pos, ir, ih, ped, gr (gravidez), al (aleitamento), ci, prec, ea,
rcm (ligação ao RCM no Infomed ou, nos medicamentos de AIM centralizada, ao RCM em português na EMA),
cod (código do subgrupo; recomendado, todas as fichas base o têm),
int: [["alvo(s)", "efeito", gravidade 1–3], ...], tags, fonte, notas
```

Os `tags` são as classes do fármaco (ex.: `aine, qt, serotoninergico`). Os alvos de cada interação podem ser uma DCI ou uma classe.

## Aviso

A edição base foi redigida a partir de informação clínica geral e deve ser confirmada no RCM em vigor antes de prescrever. Preços e comparticipação não estão incluídos.

## Versão 2.0

Desde dezembro de 2026 é a versão principal (a anterior está em `/v1/`). Tem as funcionalidades da versão atual e ainda pesquisa tolerante a erros com sugestões, filtro por via, favoritos, histórico e monografias com separadores. Código em `app/` (React + TypeScript + Vite + Tailwind): `npm run dev` abre-a em http://localhost:5173/; `npm run build` compila-a para `v2/`. A publicação é automática a cada alteração no `main` (GitHub Actions), só se os testes passarem.

## Integração de fontes regulamentares

A consulta multi-fonte para apoiar a reconciliação de medicamentos está documentada em [docs/INTEGRACAO-APIS-MEDICAMENTOS.md](docs/INTEGRACAO-APIS-MEDICAMENTOS.md). Inclui CIMA, EMA PMS, RxNav/RxNorm, openFDA e um adaptador Infomed condicionado à disponibilização de endpoint oficial autorizado. À parte desse adaptador, os scripts de `scripts/infomed/` leem o Infomed automaticamente, com autorização do Infarmed (D31 e D59). As consultas geram rascunhos e proveniência; não validam nem publicam posologias automaticamente.

## Desenvolvimento

A página continua a não precisar de compilação. O Node serve apenas para validar os dados e correr os testes:

```
npm ci
npm run validar     # estrutura das fichas (corre também no CI)
npm test            # testes unitários
npm run test:e2e    # testes de interface (desktop e telemóvel)
npm run serve       # servidor local em http://localhost:4173/
```

Documentação: [Arquitetura](ARCHITECTURE.md) · [Roadmap e backlog](ROADMAP.md) · [Modelo de dados](DATA_MODEL.md) · [Segurança clínica](CLINICAL_SAFETY.md) · [Testes](TESTING.md) · [Alterações](CHANGELOG.md) · [Decisões técnicas](docs/DECISOES.md) · [Problemas conhecidos](docs/PROBLEMAS_CONHECIDOS.md)
