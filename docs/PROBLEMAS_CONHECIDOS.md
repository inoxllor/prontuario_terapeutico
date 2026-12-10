# Problemas conhecidos

| # | Gravidade | Problema | Plano |
|---|---|---|---|
| P1 | Alta (clínica) | Nenhuma ficha validada contra o RCM em vigor | Revisão humana; Fase 2.4 |
| P2 | Média | 453/459 fichas sem ligação ao RCM; 28 com marcas "(confirmar)" | Preencher a partir do Infomed |
| P3 | Média | Sem código ATC, vias, monitorização, estado de validação | Fase 2 |
| P4 | Média | Pesquisa só por substring exata, sem tolerância a erros | Fase 1.4 |
| P5 | Média | `tags` escassas em várias fichas base limitam o verificador por classes | Rever com o RG |
| P6 | Baixa | Categorias dos Índices (gravidez, aleitamento, pediatria) deduzidas por palavras-chave | Campos estruturados na Fase 2 |
| P7 | Baixa | 459/459 fichas sem campo `al` (aleitamento em `gr` em 20) | Preencher a partir do RCM 4.6 |
| P8 | Baixa | 18 ajustes renais com números mas sem "ClCr"/"TFG": a calculadora não destaca o escalão | Rever o texto dessas fichas |
| P9 | Baixa (segurança) | Código residual de base de dados partilhada (`window.claude.use("db")`), inativo no GitHub Pages | Remover na v2 |
| P10 | Baixa (segurança) | Sem Content-Security-Policy | Acrescentar na v2 (a v1 usa estilos e scripts inline) |
| P12 | Média | v2 ainda não publicada (Pages sem compilação) | Tarefa 1.2b |
| P13 | Média | Campo `vias` vazio nas 459 fichas; vias apenas deduzidas; 16 fichas sem via deduzível (ex.: soluções para perfusão, insulinas) | Revisão do relatório; tarefa 2.2b |
| P14 | Baixa | v2 ainda sem Índices, formulário de edição, importação/exportação, 12 temas e PWA própria | Tarefas 1.3–1.7 |
| P11 | Baixa | Fichas do utilizador só no navegador, sem cópia de segurança automática | IndexedDB + exportação na v2 |
