# Modelo de dados

## v1 (atual)

Cada ficha é um objeto plano. Fonte de verdade: `scripts/lib/dados.mjs` (validador) e o formulário em `index.html`.

| Campo | Tipo | Obrig. | Conteúdo |
|---|---|---|---|
| `id` | texto | sim | identificador estável, minúsculas e hífens (ex.: `acido-valproico`). Nunca reutilizar. |
| `dci` | texto | sim | Denominação Comum Internacional |
| `grupo` | inteiro 1–22 | sim | grupo farmacoterapêutico (Despacho n.º 4742/2014); 21 = Plantas medicinais (fora do Prontuário, D21); 22 = Em investigação: psicadélicos (sem AIM, D23) |
| `cod` | texto | recomendado | subgrupo PT (ex.: `3.4.2.1`); tem de existir em `PT.subs` e pertencer ao `grupo`. Grupos 17, 21 e 22 não têm subgrupos. |
| `sub` | texto | não | nome livre do subgrupo (usado quando não há `cod`) |
| `marcas`, `apres` | texto | sim | nomes comerciais; apresentações |
| `vias` | texto | não | vias de administração separadas por vírgula, do vocabulário: PO, SL, IV, IM, SC, inalatória, nasal, tópica, oftálmica, auricular, retal, vaginal, transdérmica. Sem o campo, a interface deduz as vias do texto de `apres` e `pos` e marca-as como não validadas. |
| `validada` | data AAAA-MM-DD | não | data em que o revisor clínico validou a ficha base contra o RCM indicado em `fonte` (tarefa 2.4). Só com `revisor`. Uma ficha editada pelo utilizador nunca é validada. |
| `revisor` | texto | não | quem validou (ex. "RG"). |
| `ind`, `ea`, `ci`, `prec` | texto | sim | indicações; reações adversas; contraindicações; precauções |
| `intx` | texto | não | interações em texto livre |
| `int` | lista | sim | `[["alvo DCI/id ou classe(s) separadas por vírgula", "efeito", gravidade]]`, gravidade 3 = evitar, 2 = ajustar/vigiar, 1 = menor |
| `pos`, `ir`, `ih`, `ped` | texto | sim | posologia adulto; insuficiência renal (`ClCr 30–49: …; <30: …` ou `TFG …`); hepática; crianças |
| `gr`, `al` | texto | `gr` sim | gravidez; aleitamento (RCM 4.6) |
| `tags` | texto | sim | classes do fármaco, separadas por vírgula, para cruzar interações |
| `fonte`, `rcm`, `notas`, `atualizado` | texto | não | fonte; ligação RCM (só `https://`); notas; data da última edição do utilizador |

Ordem de prioridade na fusão: `B` → `edicao/*.json` → `farmacos.json`... → `localStorage` (fichas do utilizador; `removido: true` oculta).

Lacunas face ao briefing: sem código ATC, campo `vias` ainda por preencher (só deduzido), monitorização, data de revisão por ficha, estado de validação, versão do registo, nem proveniência por campo.

## v2 (Fase 2: implementado em `app/src/domain/esquema.ts`)

```ts
type Proveniencia = "oficial" | "outra-fonte" | "utilizador" | "nao-validada";
interface Campo<T = string> {
  valor: T | null;              // null → "Informação não disponível ou não validada."
  proveniencia: Proveniencia;
  fonte?: { titulo: string; url?: string; identificador?: string; obtidoEm?: string; revistoEm?: string };
}
interface Medicamento {
  id: string; versao: number; revistoEm: string | null;
  estado: "nao-validada" | "em-revisao" | "validada";
  dci: string; marcas: Campo<string[]>; atc: Campo<string[]>;
  grupo: number; subgrupo: string | null; apresentacoes: Campo; vias: Campo<string[]>;
  indicacoes: Campo; posologiaAdulto: Campo; posologiaPediatrica: Campo;
  insufRenal: Campo; insufHepatica: Campo; contraindicacoes: Campo; precaucoes: Campo;
  reacoesAdversas: Campo; interacoes: Interacao[]; gravidez: Campo; aleitamento: Campo;
  monitorizacao: Campo; rcm: Campo; classes: string[];
}
interface Interacao {
  alvo: string[]; mecanismo: Campo; consequencia: Campo;
  gravidade: "grave" | "moderada" | "ligeira" | "nao-determinada";
  recomendacao: Campo; fonte: Campo; revistoEm: string | null;
}
```

Regras de conversão v1 → v2 (script, sem alterar texto clínico): cada campo de texto passa a `{valor, proveniencia: "nao-validada"}`; vazio → `valor: null`; gravidade 3/2/1 → grave/moderada/ligeira (validado pelo RG em 2026-12-10); ATC, vias e monitorização ficam `null` até haver fonte oficial. Teste de ida e volta garante que nenhum texto se perde.

### Estado da implementação (tarefa 2.1)

- `paraV2` e `paraV1` em `app/src/domain/esquema.ts`; teste `tests/unit/v2/esquema.test.ts` faz ida e volta nas 459 fichas sem perda de texto.
- Diferenças face à proposta acima, para não perder dados da v1: `marcas` fica texto (não lista); campos extra `subgrupo {codigo, nome}`, `interacoesTexto` (`intx`), `referencias` (`fonte`), `notas`, `atualizadoEm`, `revisor`, `esquema`.
- Interações: `gravidade` 3 → grave, 2 → moderada, 1 → ligeira (validado pelo RG em 2026-12-10); a escala 1–3 da v1 fica também em `escalaV1`.
- Listas (`vias`, `classes`, `alvo`) são separadas por vírgula; ao voltar à v1 são unidas com ", " (é o formato de todas as fichas atuais).
- Desde 17-12-2026 (aprovado pelo RG, decisão D27) a v2 lê as fichas publicadas no esquema v2: `scripts/extrair-base.mjs` converte no build cada ficheiro (`base.json`, `edicao/gNN.json`, `farmacos.json`) com `paraV2` para `app/public/data/`, com os mesmos nomes. `app/src/services/dados.ts` valida a forma (`lerMedicamento`; ficha malformada é rejeitada, nunca completada) e aceita ainda o formato v1 de uma cópia local antiga. Os ficheiros de origem no repositório continuam no formato v1 (a v1 em `/v1/`, os bots e os scripts de dados leem-nos assim); as fichas do utilizador (localStorage) também.
- `versao`: `{numero, em, autor, pendente}` vindo de `versoes.json` (ver abaixo); só nas fichas publicadas, `null` noutras.

### Versão por ficha (`versoes.json`)

Ficheiro na raiz, gerado por `node scripts/versoes.mjs --atualizar` (não editar à mão): para cada id publicado guarda `versao` (inteiro), `em` (AAAA-MM-DD), `autor` e `hash` (SHA-256 do conteúdo da ficha, chaves ordenadas, 16 caracteres). Quem altera fichas corre o script com o seu nome (`VERSOES_AUTOR="Nome"` ou o nome do git): as fichas cujo hash mudou sobem uma versão. Sem isso, a ficha aparece como «Versão N: alteração ainda não registada» e `npm run validar` avisa (não bloqueia, para não travar os PR dos bots). O registo inicial (versão 1 de todas as fichas, 17-12-2026) tem o autor «registo inicial do projeto»; a autoria anterior está no histórico do git.

### Códigos ATC (tarefa 2.3, decisão D16)

Ficheiro à parte, `atc.json` na raiz (não altera as fichas; copiado para `data/atc.json` no build e guardado pelo service worker):

```jsonc
{
  "fonte":      { "titulo": "Índice ATC/DDD da OMS …", "url": "https://atcddd.fhi.no/atc_ddd_index/", "atualizadoEm": "2026-01-20", "obtidoEm": "2026-12-10" },
  "cruzamento": { "titulo": "EMA — dados dos medicamentos …", "url": "https://www.ema.europa.eu/en/medicines/download-medicine-data", "obtidoEm": "2026-12-10" },
  "estado": "nao-validada",
  "fichas": {
    "<id>": {
      "codigos": ["J01XD01", "P01AB01"],      // 5.º nível; 4.º só quando a OMS não tem 5.º (B03AC, A07CA)
      "nomes":   ["metronidazole", "metronidazole"], // nome no índice da OMS, pela mesma ordem
      "ema":     [{ "nome", "numero", "atc", "url" }], // até 3 medicamentos da EMA com a mesma substância
      "concordaEma": true,                    // true: a EMA usa um destes códigos; false: usa outro; null: sem produto na EMA
      "nota": "…"                             // obrigatória se não houver código; explica escolhas manuais
    }
  }
}
```

- Validação: `scripts/lib/atc.mjs` (corre em `npm run validar`): formato dos códigos, nomes alinhados, fonte e data, ids existentes, estado sempre "nao-validada".
- Esquema v2: `paraV2(ficha, atc)` preenche `atc` com `{ valor: [...], proveniencia: "nao-validada", fonte }`; sem código → `null`.
- Interface: a monografia mostra os códigos (ligação à página da OMS), a fonte, as datas, a concordância com a EMA e "Não validado"; sem código mostra "Informação não disponível ou não validada.".
- Método e escolhas: `docs/ATC.md`; termos de pesquisa em `scripts/atc/termos.txt`; escolhas manuais justificadas em `scripts/atc/escolhas.json`.

## Norma da posologia (D48, 29-12-2026)

Aplica-se a `pos`, `ir`, `ih` e `ped` de fármacos, associações, plantas e suplementos.

- Uma linha por indicação: `Indicação: dose por toma ou por dia, via, frequência, duração. Início: … Máx.: …`, sempre por esta ordem. O que a fonte não dá omite-se, nunca se deduz.
- Titulação, casos graves, idosos, duração e administração: frases curtas à parte, com rótulo (`Ajuste da dose:`, `Idosos:`, `Duração:`, `Administração:`).
- Dose sempre em massa (mg, µg, g, UI); unidades só como complemento: `400 mg (2 comprimidos de 200 mg)`. Associações: mg de cada componente. Gotas, ml, % ou inalações quando a massa não se aplica. Sem dosagem por unidade na fonte: `[A fonte não indica a dosagem por unidade]`.
- Formas fixas: PO, SL, IV, IM, SC; `1×/dia`; `cada 12 h` (não se converte em `2×/dia`); intervalos com traço (`400–800 mg`).
- Renal: `ClCr a–b: …; <c: …` ou `TFG …`, com os limites da fonte.
- Mudar a forma não muda a dose: nenhum número ou unidade desaparece ou muda sem ser assinalado.

Exemplo: `Hipertensão arterial: 400 mg/dia PO, em 1 toma de manhã (preferencial) ou em 2 tomas, de manhã e à noite.`
