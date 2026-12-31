# Subagentes do Claude Code

Fluxo de trabalho com três papéis (proposto pelo RG, dez. 2026), atribuídos aos agentes já existentes em vez de criar agentes duplicados. Pedir, por exemplo, "usa o ficha-reviewer no g05" ou "passa o code-reviewer e o ui-ux-tester neste PR".

| Papel | Responsável por | Agentes |
|---|---|---|
| 🤖 1. Desenvolvimento | Programação, interface, arquitetura, integração de funcionalidades, correção de erros | `javascript-pro` |
| 🧪 2. Qualidade | Testes automatizados, regressões, segurança informática, desempenho, compatibilidade móvel, acessibilidade | `code-reviewer` (código, segurança, desempenho), `ui-ux-tester` (fluxos e telemóvel), `accessibility-tester` (WCAG) |
| 🩺 3. Revisão de conteúdo clínico | Referências documentais, dados incompletos, inconsistências farmacológicas, relatórios de revisão | `ficha-reviewer` |

Sequência por tarefa: Desenvolvimento implementa com testes → Qualidade revê o diff e corre `npm run test:all` → Revisão clínica intervém sempre que a tarefa toca em fichas ou em lógica clínica (calculadoras, interações, índices). Nenhum agente altera texto clínico ou marca fichas como validadas: isso é do RG.

| Agente | Para quê | Origem |
|---|---|---|
| `ficha-reviewer` | Rever fichas: fontes, dados em falta, campos, códigos PT, ajuste renal, interações e tags, ids, doses implausíveis; relatórios em `docs/revisoes/` | próprio |
| `conferente-fonte` | Conferir fichas, campo a campo, com a fonte guardada em `docs/revisoes/`, com citação em cada divergência; só lê | próprio |
| `accessibility-tester` | Contraste dos temas, navegação por teclado, leitores de ecrã, alvos de toque no telemóvel | VoltAgent, reescrito |
| `ui-ux-tester` | Testar os fluxos da página (pesquisa, fichas, calculadora renal, interações, formulário) com Playwright | VoltAgent, reescrito |
| `code-reviewer` | Rever alterações antes de juntar ao main: qualidade, segurança, desempenho (só leitura) | VoltAgent, reescrito |
| `javascript-pro` | Escrever ou refazer o código (JavaScript na v1, TypeScript/React na v2) | VoltAgent, reescrito |

Os agentes marcados VoltAgent partiram de [VoltAgent/awesome-claude-code-subagents](https://github.com/VoltAgent/awesome-claude-code-subagents) (licença MIT, © 2025 VoltAgent) e foram reescritos para o Prontuário em 31-12-2026. As regras comuns estão no `CLAUDE.md`, que os agentes também recebem: não as repetir nos ficheiros.

## Limites de consumo

| Agente | Modelo | `effort` | `maxTurns` |
|---|---|---|---|
| `code-reviewer` | sonnet | o da sessão ou o do modelo | 40 |
| `ui-ux-tester` | sonnet | o da sessão ou o do modelo | 60 |
| `accessibility-tester` | haiku | low | 40 |
| `conferente-fonte` | sonnet | high | sem limite |

- Ao atingir `maxTurns`, o agente devolve o que tem, marcado como parcial: não conta como revisão completa.
- Os revisores clínicos não têm `maxTurns`, para uma conferência não ficar a meio, nem `memory`, que lhes daria ferramentas de escrita.
