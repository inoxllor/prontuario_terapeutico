/**
 * Classificação da ligação RCM/FT por jurisdição.
 * A jurisdição é determinada pelo hostname HTTPS validado, nunca pelo URL completo.
 * Ligação estrangeira (CIMA, EMA, etc.) não confirma o RCM português.
 */
import { classificarHostRcm, hostnameHttps } from "./rcm-host.mjs";

export type JurisdicaoRcm = "PT" | "EMA" | "ES" | "outra" | "ausente";

export interface InfoRcm {
  jurisdicao: JurisdicaoRcm;
  /** Texto curto para botões e links */
  rotulo: string;
  /** Texto explicativo junto ao estado/link */
  detalhe: string;
}

export function infoRcm(url?: string | null): InfoRcm {
  const jurisdicao = classificarHostRcm(hostnameHttps(url));
  switch (jurisdicao) {
    case "PT":
      return {
        jurisdicao,
        rotulo: "RCM português (Infomed)",
        detalhe: "Ligação ao RCM português (Infomed). Confirmar que é a versão em vigor.",
      };
    case "EMA":
      return {
        jurisdicao,
        rotulo: "RCM EMA (UE)",
        detalhe: "Ligação ao RCM da EMA (UE). Não substitui a confirmação no RCM português em vigor no Infomed, salvo AIM centralizada em português.",
      };
    case "ES":
      return {
        jurisdicao,
        rotulo: "FT espanhola (CIMA)",
        detalhe: "Ligação à ficha técnica espanhola (CIMA/AEMPS). Não é o RCM português — confirmar no Infomed.",
      };
    case "outra":
      return {
        jurisdicao,
        rotulo: "Fonte externa",
        detalhe: "Ligação a fonte externa. Não é o RCM português — confirmar no Infomed.",
      };
    case "ausente":
      return {
        jurisdicao,
        rotulo: "Sem ligação ao RCM",
        detalhe: "Sem ligação ao RCM. Confirmar no Infomed (RCM português em vigor).",
      };
  }
}

/** Só ligações HTTPS a hosts do Infarmed contam como RCM português. */
export function eRcmPortugues(url?: string | null): boolean {
  return infoRcm(url).jurisdicao === "PT";
}
