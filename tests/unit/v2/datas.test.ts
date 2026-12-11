// Datas mostradas ao utilizador em DD-MM-AAAA (pedido do RG, 2026-12-11).
import { describe, it, expect } from "vitest";
import { dataHoraPT, dataPT } from "../../../app/src/domain/datas";

describe("datas", () => {
  it("AAAA-MM-DD → DD-MM-AAAA sem depender do fuso horário", () => {
    expect(dataPT("2026-12-09")).toBe("09-12-2026");
    expect(dataPT("2026-01-20")).toBe("20-01-2026");
  });
  it("data e hora locais", () => {
    expect(dataHoraPT(new Date(2026, 11, 11, 8, 5))).toBe("11-12-2026, 08:05");
  });
  it("valores em falta ou inválidos", () => {
    expect(dataPT(null)).toBe("—");
    expect(dataHoraPT(null)).toBe("data desconhecida");
    expect(dataHoraPT("x")).toBe("data desconhecida");
  });
});
