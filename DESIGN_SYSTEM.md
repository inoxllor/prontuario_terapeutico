# Sistema de design global

## Objetivo
Estabelecer uma linguagem visual única para todas as áreas do Prontuário Terapêutico, sem alterar a semântica clínica, os dados das fichas ou os fluxos funcionais.

## Princípios
- **Uma única fonte de cor:** os tokens dos temas já existentes (`--bg`, `--ink`, `--mut`, `--line`, `--soft`, `--acc`, `--nav`) continuam a controlar todas as superfícies e estados.
- **Hierarquia previsível:** títulos equilibrados, texto secundário discreto e espaçamento consistente entre secções.
- **Componentes reutilizáveis:** classes `pt-card`, `pt-card-muted`, `pt-page-heading`, `pt-section-heading`, `pt-toolbar`, `pt-eyebrow`, `pt-muted` e `pt-focus-ring`.
- **Acessibilidade por omissão:** foco visível, alvos tácteis de pelo menos 44 px, respeito por movimento reduzido e contraste herdado dos temas.
- **Responsividade:** conteúdo sem largura mínima excessiva, tabelas com deslocamento horizontal em ecrãs estreitos e grelhas que podem adaptar-se por componente.

## Tokens
- Raios: `--pt-radius-sm/md/lg`.
- Elevação subtil: `--pt-shadow-card`.
- Foco: `--pt-shadow-focus`.
- Largura e ritmo: `--pt-content-width` e `--pt-space-section`.

## Aplicação progressiva
1. Aplicar os padrões de cabeçalho de página e cartões a Consulta, Índices, Favoritos, Comparador e Calculadoras.
2. Harmonizar estados vazios, carregamento, erro e confirmação.
3. Harmonizar tabelas e formulários específicos sem alterar os seus contratos.
4. Validar visualmente os temas claro, escuro, papel, menta, céu e alto contraste em desktop e telemóvel.

## Limites desta alteração
Esta PR introduz as fundações transversais e normalizações seguras. Não reescreve componentes de domínio nem altera conteúdo clínico. A adoção das classes reutilizáveis deve acontecer gradualmente, área a área, com testes de regressão.
