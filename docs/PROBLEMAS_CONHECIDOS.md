# Problemas conhecidos

| # | Gravidade | Problema | Plano |
|---|---|---|---|
| P1 | Alta (clínica) | Nenhuma ficha validada contra o RCM em vigor | Revisão humana; Fase 2.4 |
| P2 | Média | 5 fichas sem ligação ao RCM (20-12-2026, ver `docs/revisoes/2026-12-20-ligacoes-rcm.md`); 28 com marcas "(confirmar)" | Preencher a partir do Infomed |
| P3 | Média | Sem código ATC, vias, monitorização, estado de validação | Fase 2 |
| P5 | Média | `tags` escassas em várias fichas base limitam o verificador por classes | Rever com o RG |
| P6 | Baixa | Categorias dos Índices (gravidez, aleitamento, pediatria) deduzidas por palavras-chave | Campos estruturados na Fase 2 |
| P7 | Baixa | 459/459 fichas sem campo `al` (aleitamento em `gr` em 20) | Preencher a partir do RCM 4.6 |
| P8 | Baixa | 18 ajustes renais com números mas sem "ClCr"/"TFG": a calculadora não destaca o escalão | Rever o texto dessas fichas |
| P9 | Baixa (segurança) | Código residual de base de dados partilhada (`window.claude.use("db")`), inativo no GitHub Pages | Remover na v2 |
| P10 | Baixa (segurança) | Sem Content-Security-Policy | Acrescentar na v2 (a v1 usa estilos e scripts inline) |
| P13 | Média | Campo `vias` vazio nas 459 fichas; vias apenas deduzidas; 16 fichas sem via deduzível (ex.: soluções para perfusão, insulinas) | Revisão do relatório; tarefa 2.2b |
| P14 | Baixa | Fichas do utilizador ainda com o localStorage como fonte (cópia em IndexedDB), por compatibilidade com a v1 | Troca 1.8 |
| P15 | Baixa | Acessibilidade: testes automáticos sem violações; falta teste manual com leitor de ecrã (VoiceOver/TalkBack) | RG ou utilizador de teste |
| P16 | Média | Bacitracina + neomicina oral (Dimicina comprimidos, 1.1.7) sem ficha: comercializada em Portugal, mas o Infomed não disponibiliza o RCM, não há FT na CIMA, o indice.eu só descreve a pomada e o RG não encontrou o documento (29-12-2026) | Fica na lista como sem fonte; criar a ficha só com RCM ou folheto |
| P11 | Baixa | Fichas do utilizador só no navegador, sem cópia de segurança automática | IndexedDB + exportação na v2 |
