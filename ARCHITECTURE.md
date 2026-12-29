# Arquitetura

Estado em 2026-12-10 (versão 1.1, Fase 0). Ver também [DATA_MODEL.md](DATA_MODEL.md) e [docs/DECISOES.md](docs/DECISOES.md).

## Arquitetura atual (v1)

Aplicação estática, sem servidor nem passo de compilação, publicada no GitHub Pages a partir da raiz do `main`.

```
index.html            interface, estilos e lógica (≈480 linhas, 139 KB)
  ├─ const B          45 fichas base embutidas
  ├─ const PT         classificação PT (subgrupos e DCI da 11.ª ed.)
  └─ lógica           pesquisa, índices, verificador, calculadora renal, formulário
edicao/g01–g20.json   414 fichas, um ficheiro por grupo, carregadas por fetch
farmacos.json         fichas partilhadas acrescentadas por commit (hoje vazio)
manifest.webmanifest  PWA (instalação); ícones em icons/
sw.js                 service worker: rede primeiro para página e fichas, cópia local sem rede (cabeçalhos x-origem/x-obtido)
localStorage          fichas do utilizador, tema (só no navegador)
sessionStorage        valores da calculadora renal (só na sessão do separador; D49)
scripts/              validação, preparação dos dados da v2, relatórios e servidor local (Node, só desenvolvimento)
app/                  v2 (React + TypeScript + Vite + Tailwind), compilada para v2/ (gerado, fora do git)
  src/domain/         lógica clínica pura: renal.ts, interacoes.ts, vias.ts, texto.ts
  src/services/       dados.ts (carga e origem dos dados), pesquisa.ts
  src/components/     Monografia (separadores), CalculadoraRenal, VerificadorInteracoes, ListaFichas, EstadoDados
  src/hooks/ types/   rotas por hash, tema; tipos da ficha v1
tests/                Vitest (unitários) e Playwright (interface, desktop e telemóvel)
.github/workflows/    CI: validação, testes e auditoria de dependências em cada PR
```

Fluxo de dados: `B` + `edicao/*.json` + `farmacos.json` → fusão por `id` com as fichas do `localStorage` (a versão do utilizador prevalece) → objeto `M` em memória → render por `innerHTML` com escape (`esc`).

## Arquitetura recomendada (v2)

Mantém-se estática e compatível com o GitHub Pages; sem backend enquanto uma solução local for suficiente.

| Camada | Tecnologia | Justificação |
|---|---|---|
| Interface | React + TypeScript (strict) + Vite | Componentes testáveis; tipagem do modelo clínico; build estático |
| Estilos | Tailwind CSS | Responsivo mobile-first; temas por variáveis CSS (os 12 temas atuais mantêm-se) |
| Pesquisa | Fuse.js (~7 KB) | Tolerante a erros, offline, sem servidor |
| Armazenamento | IndexedDB via `idb` (~1 KB) | Favoritos, histórico, fichas do utilizador, cópia local dos dados com data de sincronização |
| PWA | Manifest + service worker (Workbox via `vite-plugin-pwa`) | Instalação, offline, cache controlada |
| Validação | Zod (ou o validador atual portado) | Esquema único para importação, CI e tipos |
| Testes | Vitest + Playwright | Já em uso desde a Fase 0 |
| CI/CD | GitHub Actions | Já em uso; na v2 também compila e publica |

Estrutura-alvo, adaptada da proposta do RG à auditoria:

```
public/            manifest.webmanifest, icons/, sw (gerado)
data/              fichas (JSON por grupo), classificacoes/ (PT, ATC), interacoes/
src/
  domain/          tipos e funções puras: calculadoras, correspondência de interações, categorias dos índices
  services/        medicationService, searchService, interactionService, storageService (IndexedDB)
  components/      Search, MedicationCard, Monograph (separadores), Interactions, Calculators, Layout
  pages/           Home, Medications, Indices, Interactions, Calculators, Data (edição/importação), Administration (futuro)
  hooks/ utils/ types/
tests/             unit/ (Vitest), e2e/ (Playwright)
scripts/           validação e conversão de dados
backend/           reservado (Fase 6)
docs/              decisões, problemas conhecidos
```

Diferenças face à proposta: os dados ficam em `data/` na raiz e não em `src/data/`, para serem servidos como ficheiros e atualizados sem recompilar a aplicação (permite indicar a data da última sincronização e atualizar offline). A lógica clínica vive em `src/domain/`, separada dos serviços, para ser testada isoladamente. Acrescenta-se `pages/Indices` (já existe na v1).

## Transição

Estado (v2.0, tarefa 1.8 concluída): o workflow `publicar.yml` monta o site com `scripts/montar-site.mjs`: a v2 na raiz, a v1 em `/v1/` e `/v2/` a redirecionar para a raiz. As duas versões partilham o armazenamento local (mesma origem). O service worker da v2 (`sw.js` na raiz) substitui o da v1 nos navegadores que já o tinham; a v1 tem o seu em `/v1/sw.js`. As caches usam prefixos distintos (`prontuario-v2-*` e `prontuario-*`). Os dados da v2 são preparados a partir da v1 (`scripts/extrair-base.mjs`), que continua a ser a fonte até à troca.


A v2 é publicada em paralelo (`/v2/`) até haver paridade funcional verificada pelos testes Playwright; depois passa para a raiz e a v1 fica em `/v1/`. Os dados do `localStorage` (fichas, tema, calculadora) são migrados para IndexedDB no primeiro arranque. Publicar a v2 exige mudar o GitHub Pages para "GitHub Actions" como origem.

## Backend futuro (Fase 6)

Python + FastAPI + PostgreSQL apenas quando houver: edição partilhada com perfis reais (Fase 5), importação regular da base de dados do Infarmed, ou o assistente com RAG. Nenhuma credencial ou chave de API no frontend.
