# Subagentes do Claude Code

Agentes usados pelo Claude Code neste repositório (pedir, por exemplo, "usa o ficha-reviewer no g05").

| Agente | Para quê | Origem |
|---|---|---|
| `ficha-reviewer` | Rever fichas: campos, códigos PT, formato do ajuste renal, alvos de interações e tags, ids duplicados, doses implausíveis | próprio |
| `accessibility-tester` | Contraste dos temas, navegação por teclado, leitores de ecrã, alvos de toque no telemóvel | VoltAgent |
| `ui-ux-tester` | Testar os fluxos da página (pesquisa, fichas, calculadora renal, interações, formulário) com Playwright | VoltAgent |
| `code-reviewer` | Rever alterações ao `index.html` antes de juntar ao main (só leitura) | VoltAgent |
| `javascript-pro` | Escrever ou refazer o JavaScript sem dependências do `index.html` | VoltAgent |

Os agentes marcados VoltAgent vêm de [VoltAgent/awesome-claude-code-subagents](https://github.com/VoltAgent/awesome-claude-code-subagents) (licença MIT, © 2025 VoltAgent), com um bloco de contexto do Prontuário acrescentado e ferramentas ajustadas.
