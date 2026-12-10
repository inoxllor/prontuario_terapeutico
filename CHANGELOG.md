# Registo de alterações

Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-PT/1.1.0/). Datas em AAAA-MM-DD.

## [Por publicar]

## [1.2.0] — 2026-12-10 — Fase 1, tarefa 1.1: PWA

### Acrescentado
- Aplicação instalável (PWA): `manifest.webmanifest`, ícones em `icons/` (gerados por `scripts/gerar-icones.mjs`), botão "Instalar no dispositivo" quando o navegador o permite.
- Funcionamento offline: service worker (`sw.js`) guarda a página, os 21 ficheiros de fichas e os tipos de letra; página e fichas são pedidas primeiro à rede (limite de 6 s) e só sem rede se usa a cópia local.
- Indicação da origem e data dos dados por baixo da barra de estado: "Fichas atualizadas a partir do servidor em …", ou aviso "Sem ligação: a mostrar a cópia local das fichas obtida em …", ou aviso de lista incompleta quando algum ficheiro de fichas não carregou (antes falhava em silêncio).
- Atualização automática das fichas quando a ligação volta.
- Testes: `tests/e2e/pwa.spec.mjs` (manifest, com rede, sem rede, ficheiro em falta) e teste unitário que garante que o service worker guarda os mesmos ficheiros que a página carrega.

### Dados
- Nenhuma ficha alterada.

## [1.1.0] — 2026-12-10 — Fase 0

### Acrescentado
- Validação estrutural de todas as fichas (`npm run validar`): campos obrigatórios, tipos, ids únicos entre origens, subgrupo PT existente e do grupo certo, formato das interações, ligação RCM só `https://`. Avisos não bloqueantes: sem RCM, sem aleitamento, marcas "(confirmar)", ajuste renal sem ClCr/TFG.
- Testes unitários (Vitest, 12) e de interface (Playwright, 13 cenários × desktop e telemóvel).
- CI no GitHub Actions: validação, testes e auditoria de dependências em cada pull request.
- Documentação: ARCHITECTURE, ROADMAP, DATA_MODEL, CLINICAL_SAFETY, TESTING, CHANGELOG, decisões técnicas e problemas conhecidos.
- Servidor local de desenvolvimento (`npm run serve`).

### Alterado
- Calculadora renal: quando o valor calculado não corresponde a nenhum escalão da ficha, o texto deixa de dizer "não há ajuste indicado" e passa a avisar que isso não significa que o ajuste seja desnecessário.

### Dados
- Nenhuma ficha alterada.

## [1.0.0] — 2026-12-10

Versão anterior à Fase 0: 459 fichas, 20 grupos e subgrupos PT, pesquisa, Índices (grupo, gravidez, aleitamento, pediatria), verificador de interações, calculadora renal, 12 temas, formulário com exportação/importação JSON (PRs #1–#5).
