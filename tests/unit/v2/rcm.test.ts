import { describe, expect, it } from "vitest";
import { eRcmPortugues, infoRcm } from "../../../app/src/domain/rcm";

describe("infoRcm / jurisdição", () => {
  it("classifica Infomed como PT", () => {
    const url = "https://extranet.infarmed.pt/INFOMED-fo/pesquisa.page";
    expect(infoRcm(url).jurisdicao).toBe("PT");
    expect(eRcmPortugues(url)).toBe(true);
  });
  it("classifica CIMA como ES e não como RCM português", () => {
    const url = "https://cima.aemps.es/cima/dochtml/ft/50239/FT_50239.html";
    expect(infoRcm(url).jurisdicao).toBe("ES");
    expect(eRcmPortugues(url)).toBe(false);
  });
  it("classifica EMA", () => {
    expect(infoRcm("https://www.ema.europa.eu/en/medicines/human/EPAR/x").jurisdicao).toBe("EMA");
  });
  it("ausente sem URL", () => {
    expect(infoRcm(undefined).jurisdicao).toBe("ausente");
    expect(infoRcm("").jurisdicao).toBe("ausente");
  });
});
