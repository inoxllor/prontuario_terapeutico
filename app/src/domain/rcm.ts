/**
 * Classificação da ligação RCM/FT por jurisdição.
 * Ligação a RCM estrangeiro (CIMA, EMA, DOI) não conta como confirmação do RCM português.
 */

export type JurisdicaoRcm = "PT" | "EMA" | "ES" | "outra" | "ausente";

export interface InfoRcm {
  jurisdicao: JurisdicaoRcm;
  /** Texto curto para botões e links */
  rotulo: string;
  /** Texto explicativo junto ao estado/link */
  detalhe: string;
}

export function infoRcm(url?: string | null): InfoRcm {
  if (!url || !/^https:\/\//i.test(url)) {
    return {
      jurisdicao: "ausente",
      rotulo: "Sem ligação ao RCM",
      detalhe: "Sem ligação ao RCM. Confirmar no Infomed (RCM português em vigor).",
    };
  }
  if (/infarmed\.pt|infomed/i.test(url)) {
    return {
      jurisdicao: "PT",
      rotulo: "RCM português (Infomed)",
      detalhe: "Ligação ao RCM português (Infomed). Confirmar que é a versão em vigor.",
    };
  }
  if (/ema\.europa\.eu/i.test(url)) {
    return {
      jurisdicao: "EMA",
      rotulo: "RCM EMA (UE)",
      detalhe: "Ligação ao RCM da EMA (UE). Não substitui a confirmação no RCM português em vigor no Infomed, salvo AIM centralizada em português.",
    };
  }
  if (/cima\.aemps\.es|aemps\.es/i.test(url)) {
    return {
      jurisdicao: "ES",
      rotulo: "FT espanhola (CIMA)",
      detalhe: "Ligação à ficha técnica espanhola (CIMA/AEMPS). Não é o RCM português — confirmar no Infomed.",
    };
  }
  return {
    jurisdicao: "outra",
    rotulo: "Fonte externa",
    detalhe: "Ligação a fonte externa. Não é o RCM português — confirmar no Infomed.",
  };
}

/** Só ligações ao Infomed contam como RCM português. */
export function eRcmPortugues(url?: string | null): boolean {
  return infoRcm(url).jurisdicao === "PT";
}
