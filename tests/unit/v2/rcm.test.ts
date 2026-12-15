import { describe, expect, it } from "vitest";
import { eRcmPortugues, infoRcm } from "../../../app/src/domain/rcm";

describe("infoRcm / jurisdição por hostname HTTPS", () => {
  it("classifica Infomed em subdomínio do Infarmed como PT", () => {
    const url = "https://extranet.infarmed.pt/INFOMED-fo/pesquisa.page";
    expect(infoRcm(url).jurisdicao).toBe("PT");
    expect(eRcmPortugues(url)).toBe(true);
  });
  it("classifica o domínio raiz e subdomínios Infarmed como PT", () => {
    expect(infoRcm("https://infarmed.pt/")).toMatchObject({ jurisdicao: "PT" });
    expect(infoRcm("https://www.infarmed.pt/")).toMatchObject({ jurisdicao: "PT" });
  });
  it("classifica CIMA como ES e não como RCM português", () => {
    const url = "https://cima.aemps.es/cima/dochtml/ft/50239/FT_50239.html";
    expect(infoRcm(url).jurisdicao).toBe("ES");
    expect(eRcmPortugues(url)).toBe(false);
  });
  it("classifica EMA apenas pelo hostname", () => {
    expect(infoRcm("https://www.ema.europa.eu/en/medicines/human/EPAR/x").jurisdicao).toBe("EMA");
  });
  it("não aceita domínios falsos, nem correspondências no path/query", () => {
    expect(infoRcm("https://infarmed.pt.evil.example/").jurisdicao).toBe("outra");
    expect(infoRcm("https://evil.example/infarmed.pt").jurisdicao).toBe("outra");
    expect(infoRcm("https://example.com/?src=ema.europa.eu").jurisdicao).toBe("outra");
    expect(infoRcm("https://cima.aemps.es.evil.example/").jurisdicao).toBe("outra");
  });
  it("não aceita HTTP, URL malformado ou esquema perigoso", () => {
    for (const url of ["http://infarmed.pt/", "https://", "javascript:alert(1)", "not a url"]) {
      expect(infoRcm(url).jurisdicao).toBe("ausente");
      expect(eRcmPortugues(url)).toBe(false);
    }
  });
  it("trata URL ausente e vazia", () => {
    expect(infoRcm(undefined).jurisdicao).toBe("ausente");
    expect(infoRcm("").jurisdicao).toBe("ausente");
  });
});
