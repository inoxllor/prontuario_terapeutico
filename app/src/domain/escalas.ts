/**
 * Calculadoras clínicas da Fase 4: IMC, CHA2DS2-VASc / CHA2DS2-VA, HAS-BLED, CURB-65 e NEWS2.
 * Funções puras, sem estado. Cada uma devolve a pontuação, os critérios que contaram e a interpretação
 * tal como está na fonte publicada (sem extrapolações). Os testes (tests/unit/v2/escalas.test.ts)
 * usam os valores das tabelas originais.
 *
 * Nenhuma escala substitui o juízo clínico. Textos de interpretação e casos de referência
 * aprovados pelo RG em 2026-12-11 (CLINICAL_SAFETY.md); qualquer alteração volta a precisar de revisão.
 */

export interface Referencia { texto: string; url?: string }
export interface Escala { id: string; nome: string; versao: string; referencias: Referencia[]; limitacoes: string[] }

/* ───────────────────────── IMC ───────────────────────── */

export const IMC: Escala = {
  id: "imc", nome: "Índice de massa corporal (IMC)", versao: "Classificação da OMS para adultos",
  referencias: [{ texto: "WHO. Obesity: preventing and managing the global epidemic. Technical Report Series 894, 2000.", url: "https://iris.who.int/handle/10665/42330" }],
  limitacoes: ["Só para adultos (≥ 18 anos); em crianças usar percentis por idade e sexo.", "Não distingue massa gorda de massa muscular; menos fiável em idosos, atletas, grávidas e com edemas."],
};

export interface ResultadoImc { imc: number; classe: string }

/** IMC = peso (kg) / altura (m)². Classes da OMS (TRS 894). Devolve null se os valores não forem plausíveis. */
export function calcularImc(pesoKg: number, alturaCm: number): ResultadoImc | null {
  if (!(pesoKg > 0 && pesoKg < 700 && alturaCm >= 50 && alturaCm < 280)) return null;
  const m = alturaCm / 100;
  const imc = pesoKg / (m * m);
  const r = Math.round(imc * 10) / 10; // a OMS classifica com uma casa decimal
  const classe =
    r < 18.5 ? "Baixo peso" :
    r < 25 ? "Peso normal" :
    r < 30 ? "Pré-obesidade" :
    r < 35 ? "Obesidade classe I" :
    r < 40 ? "Obesidade classe II" : "Obesidade classe III";
  return { imc, classe };
}

/* ─────────────────── CHA2DS2-VASc / CHA2DS2-VA ─────────────────── */

export const CHA2DS2: Escala = {
  id: "cha2ds2", nome: "CHA₂DS₂-VASc e CHA₂DS₂-VA", versao: "Lip 2010; CHA₂DS₂-VA das recomendações ESC 2024",
  referencias: [
    { texto: "Lip GYH et al. Refining clinical risk stratification for predicting stroke and thromboembolism in atrial fibrillation. Chest 2010;137:263-72.", url: "https://doi.org/10.1378/chest.09-1584" },
    { texto: "Van Gelder IC et al. 2024 ESC Guidelines for the management of atrial fibrillation. Eur Heart J 2024;45:3314-414.", url: "https://doi.org/10.1093/eurheartj/ehae176" },
  ],
  limitacoes: [
    "Só para fibrilhação auricular não valvular (excluídas estenose mitral moderada a grave e próteses valvulares mecânicas).",
    "Na miocardiopatia hipertrófica e na amiloidose cardíaca a ESC 2024 recomenda anticoagular independentemente da pontuação.",
    "Avaliar também o risco hemorrágico (HAS-BLED) e corrigir fatores modificáveis.",
  ],
};

export interface DadosCha2ds2 {
  insuficienciaCardiaca: boolean; hipertensao: boolean; idade: number; diabetes: boolean;
  avcAitTromboembolismo: boolean; doencaVascular: boolean; sexoFeminino: boolean;
}
export interface ResultadoCha2ds2 { vasc: number; va: number; criterios: string[]; recomendacaoVa: string }

export function calcularCha2ds2(d: DadosCha2ds2): ResultadoCha2ds2 | null {
  if (!(d.idade >= 18 && d.idade < 130)) return null;
  const c: [boolean, number, string][] = [
    [d.insuficienciaCardiaca, 1, "Insuficiência cardíaca (C)"],
    [d.hipertensao, 1, "Hipertensão (H)"],
    [d.idade >= 75, 2, "Idade ≥ 75 anos (A₂)"],
    [d.diabetes, 1, "Diabetes (D)"],
    [d.avcAitTromboembolismo, 2, "AVC, AIT ou tromboembolismo prévio (S₂)"],
    [d.doencaVascular, 1, "Doença vascular (V)"],
    [d.idade >= 65 && d.idade < 75, 1, "Idade 65–74 anos (A)"],
  ];
  const va = c.reduce((s, [sim, p]) => s + (sim ? p : 0), 0);
  const vasc = va + (d.sexoFeminino ? 1 : 0);
  const criterios = c.filter(([sim]) => sim).map(([, p, t]) => `${t}: +${p}`);
  if (d.sexoFeminino) criterios.push("Sexo feminino (Sc, só no CHA₂DS₂-VASc): +1");
  // ESC 2024 (CHA2DS2-VA): 0 → não recomendada; 1 → deve ser considerada (IIa); ≥ 2 → recomendada (I).
  const recomendacaoVa =
    va >= 2 ? "Anticoagulação oral recomendada (ESC 2024, classe I)." :
    va === 1 ? "Anticoagulação oral deve ser considerada (ESC 2024, classe IIa)." :
    "Risco tromboembólico baixo pela escala; anticoagulação oral não indicada pela pontuação (ESC 2024).";
  return { vasc, va, criterios, recomendacaoVa };
}

/* ───────────────────────── HAS-BLED ───────────────────────── */

export const HASBLED: Escala = {
  id: "hasbled", nome: "HAS-BLED", versao: "Pisters 2010",
  referencias: [{ texto: "Pisters R et al. A novel user-friendly score (HAS-BLED) to assess 1-year risk of major bleeding in patients with atrial fibrillation. Chest 2010;138:1093-100.", url: "https://doi.org/10.1378/chest.10-0134" }],
  limitacoes: [
    "Uma pontuação alta não é, por si, razão para não anticoagular: serve para identificar e corrigir fatores modificáveis e vigiar mais de perto.",
    "\"INR lábil\" só se aplica a quem toma antagonista da vitamina K.",
  ],
};

export interface DadosHasBled {
  /** TA sistólica não controlada > 160 mmHg */
  hipertensao: boolean;
  /** diálise, transplante renal ou creatinina ≥ 200 µmol/L */
  funcaoRenalAnormal: boolean;
  /** doença hepática crónica (ex.: cirrose) ou bilirrubina > 2× LSN com AST/ALT/FA > 3× LSN */
  funcaoHepaticaAnormal: boolean;
  avc: boolean;
  /** hemorragia prévia ou predisposição (ex.: anemia) */
  hemorragia: boolean;
  /** INR instável/elevado ou tempo em intervalo terapêutico < 60 % */
  inrLabil: boolean;
  idade: number;
  /** antiagregantes ou AINE */
  farmacos: boolean;
  /** ≥ 8 bebidas por semana */
  alcool: boolean;
}
export interface ResultadoHasBled { pontos: number; criterios: string[]; interpretacao: string }

export function calcularHasBled(d: DadosHasBled): ResultadoHasBled | null {
  if (!(d.idade >= 18 && d.idade < 130)) return null;
  const c: [boolean, string][] = [
    [d.hipertensao, "Hipertensão não controlada (H)"],
    [d.funcaoRenalAnormal, "Função renal anormal (A)"],
    [d.funcaoHepaticaAnormal, "Função hepática anormal (A)"],
    [d.avc, "AVC (S)"],
    [d.hemorragia, "Hemorragia prévia ou predisposição (B)"],
    [d.inrLabil, "INR lábil (L)"],
    [d.idade > 65, "Idade > 65 anos (E)"],
    [d.farmacos, "Antiagregantes ou AINE (D)"],
    [d.alcool, "Álcool (D)"],
  ];
  const pontos = c.filter(([s]) => s).length;
  const interpretacao = pontos >= 3
    ? "Risco hemorrágico alto (≥ 3): corrigir fatores modificáveis e vigiar com maior frequência."
    : "Risco hemorrágico baixo a moderado (0–2).";
  return { pontos, criterios: c.filter(([s]) => s).map(([, t]) => `${t}: +1`), interpretacao };
}

/* ───────────────────────── CURB-65 ───────────────────────── */

export const CURB65: Escala = {
  id: "curb65", nome: "CURB-65", versao: "Lim 2003",
  referencias: [{ texto: "Lim WS et al. Defining community acquired pneumonia severity on presentation to hospital: an international derivation and validation study. Thorax 2003;58:377-82.", url: "https://doi.org/10.1136/thorax.58.5.377" }],
  limitacoes: [
    "Validado na pneumonia adquirida na comunidade em adultos; não se aplica a pneumonia nosocomial nem a imunodeprimidos.",
    "Pode subestimar a gravidade em doentes jovens com hipoxemia; avaliar sempre a oxigenação e o contexto social.",
  ],
};

/** Ureia: 7 mmol/L. Em mg/dL de ureia (massa molar 60,06 g/mol) o limiar equivale a 42 mg/dL; em BUN, 19,6 mg/dL. */
export const UREIA_MG_POR_MMOL = 6.006;

export interface DadosCurb65 {
  confusao: boolean;
  ureia: number;
  unidadeUreia: "mmol" | "mg";
  frequenciaRespiratoria: number;
  sistolica: number;
  diastolica: number;
  idade: number;
}
export interface ResultadoCurb65 { pontos: number; criterios: string[]; mortalidade: string; interpretacao: string }

/** «12/8» (cmHg) e valores trocados não dão pontuação: contariam como hipotensão (D58). */
export function calcularCurb65(d: DadosCurb65): ResultadoCurb65 | null {
  const ureiaMmol = d.unidadeUreia === "mg" ? d.ureia / UREIA_MG_POR_MMOL : d.ureia;
  if (!(ureiaMmol >= 0 && d.frequenciaRespiratoria > 0 && d.sistolica >= 30 && d.diastolica > 0 && d.diastolica <= d.sistolica && d.idade >= 18 && d.idade < 130)) return null;
  const c: [boolean, string][] = [
    [d.confusao, "Confusão (C)"],
    [ureiaMmol > 7, "Ureia > 7 mmol/L (U)"],
    [d.frequenciaRespiratoria >= 30, "Frequência respiratória ≥ 30/min (R)"],
    [d.sistolica < 90 || d.diastolica <= 60, "TA sistólica < 90 ou diastólica ≤ 60 mmHg (B)"],
    [d.idade >= 65, "Idade ≥ 65 anos"],
  ];
  const pontos = c.filter(([s]) => s).length;
  // Mortalidade aos 30 dias na coorte de derivação e validação (Lim 2003, tabela 4).
  const [mortalidade, interpretacao] =
    pontos <= 1 ? ["1,5 %", "Baixo risco: candidato a tratamento em ambulatório."] :
    pontos === 2 ? ["9,2 %", "Risco intermédio: considerar internamento curto ou tratamento hospitalar supervisionado."] :
    ["22 %", "Pneumonia grave: internamento; com 4–5 pontos avaliar necessidade de cuidados intensivos."];
  return { pontos, criterios: c.filter(([s]) => s).map(([, t]) => `${t}: +1`), mortalidade, interpretacao };
}

/* ───────────────────────── NEWS2 ───────────────────────── */

export const NEWS2: Escala = {
  id: "news2", nome: "NEWS2", versao: "Royal College of Physicians, 2017",
  referencias: [{ texto: "Royal College of Physicians. National Early Warning Score (NEWS) 2: standardising the assessment of acute-illness severity in the NHS. Londres: RCP, 2017.", url: "https://www.rcp.ac.uk/improving-care/resources/national-early-warning-score-news-2/" }],
  limitacoes: [
    "Para adultos (≥ 16 anos); não validado em grávidas nem em crianças.",
    "A escala 2 de SpO₂ só se usa quando há indicação clínica documentada de alvo 88–92 % (ex.: insuficiência respiratória hipercápnica).",
    "Uma pontuação baixa não exclui doença grave; a tendência ao longo do tempo é tão importante como o valor isolado.",
  ],
};

export interface DadosNews2 {
  frequenciaRespiratoria: number;
  spo2: number;
  /** escala 2: alvo 88–92 % (insuficiência respiratória hipercápnica) */
  escala2: boolean;
  oxigenio: boolean;
  sistolica: number;
  pulso: number;
  /** A = alerta; C/V/P/U = confusão nova, resposta à voz, à dor ou sem resposta */
  consciencia: "A" | "CVPU";
  temperatura: number;
}
export interface ResultadoNews2 {
  pontos: number;
  parciais: { parametro: string; pontos: number }[];
  /** algum parâmetro com 3 pontos ("red score") */
  vermelho: boolean;
  risco: "baixo" | "baixo-médio" | "médio" | "alto";
  resposta: string;
}

const faixa = (x: number, limites: [number, number][]): number => {
  // limites: [limite superior inclusivo, pontos], por ordem crescente; o último cobre o resto
  for (const [max, p] of limites) if (x <= max) return p;
  return limites[limites.length - 1]![1];
};

export function pontosSpo2(spo2: number, escala2: boolean, oxigenio: boolean): number {
  if (!escala2) return faixa(spo2, [[91, 3], [93, 2], [95, 1], [Infinity, 0]]);
  if (spo2 <= 83) return 3;
  if (spo2 <= 85) return 2;
  if (spo2 <= 87) return 1;
  if (spo2 <= 92 || !oxigenio) return 0; // 88–92 %, ou ≥ 93 % em ar ambiente
  return faixa(spo2, [[94, 1], [96, 2], [Infinity, 3]]); // ≥ 93 % com oxigénio
}

/** SpO₂ «0,95» e TA «12» não dão pontuação (D58). */
export function calcularNews2(d: DadosNews2): ResultadoNews2 | null {
  if (!(d.frequenciaRespiratoria > 0 && d.spo2 >= 30 && d.spo2 <= 100 && d.sistolica >= 30 && d.pulso > 0 && d.temperatura > 25 && d.temperatura < 45)) return null;
  const parciais = [
    { parametro: "Frequência respiratória", pontos: faixa(d.frequenciaRespiratoria, [[8, 3], [11, 1], [20, 0], [24, 2], [Infinity, 3]]) },
    { parametro: d.escala2 ? "SpO₂ (escala 2)" : "SpO₂ (escala 1)", pontos: pontosSpo2(d.spo2, d.escala2, d.oxigenio) },
    { parametro: "Ar ambiente ou oxigénio", pontos: d.oxigenio ? 2 : 0 },
    { parametro: "TA sistólica", pontos: faixa(d.sistolica, [[90, 3], [100, 2], [110, 1], [219, 0], [Infinity, 3]]) },
    { parametro: "Pulso", pontos: faixa(d.pulso, [[40, 3], [50, 1], [90, 0], [110, 1], [130, 2], [Infinity, 3]]) },
    { parametro: "Consciência", pontos: d.consciencia === "A" ? 0 : 3 },
    // a temperatura tem uma casa decimal: 35,0 → 3; 35,1–36,0 → 1; 36,1–38,0 → 0; 38,1–39,0 → 1; ≥ 39,1 → 2
    { parametro: "Temperatura", pontos: faixa(Math.round(d.temperatura * 10) / 10, [[35.0, 3], [36.0, 1], [38.0, 0], [39.0, 1], [Infinity, 2]]) },
  ];
  const pontos = parciais.reduce((s, p) => s + p.pontos, 0);
  const vermelho = parciais.some((p) => p.pontos === 3);
  const [risco, resposta]: [ResultadoNews2["risco"], string] =
        // Limiares e frequência mínima de vigilância da tabela de resposta clínica do RCP (2017).
    pontos >= 7 ? ["alto", "Resposta de emergência: avaliação imediata por equipa com competência em doente crítico; monitorização contínua."] :
    pontos >= 5 ? ["médio", "Resposta urgente: avaliação médica urgente; vigilância pelo menos de hora a hora."] :
    vermelho ? ["baixo-médio", "Parâmetro isolado com 3 pontos: avaliação médica urgente; vigilância pelo menos de hora a hora."] :
    pontos >= 1 ? ["baixo", "Avaliação pela equipa de enfermagem; vigilância pelo menos de 4 em 4 a 6 em 6 horas."] :
    ["baixo", "Vigilância pelo menos de 12 em 12 horas."];
  return { pontos, parciais, vermelho, risco, resposta };
}

export const ESCALAS: Escala[] = [IMC, CHA2DS2, HASBLED, CURB65, NEWS2];
