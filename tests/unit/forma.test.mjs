import { describe, expect, it } from "vitest";
import { readdirSync, readFileSync } from "node:fs";
import { formaTrocada } from "../../scripts/lib/forma.mjs";

const I = " [Infomed, 31-12-2026; não validado]";
const f = (apres, fonte, mais = {}) => ({ apres: apres + I, fonte: `${fonte} (AEMPS/CIMA, Espanha, nreg 1). Rascunho gerado automaticamente.`, ...mais });
describe("marca de um medicamento com o texto de outro (D69)", () => {
  it("avisa nos casos encontrados a 02-01-2027", () => {
    expect(formaTrocada(f("Pomada retal 4 mg/g", "Ficha técnica DERMATRANS 10 mg/24 H PARCHE TRANSDERMICO"))).toBeTruthy();
    expect(formaTrocada(f("Solução injetável 0.5 mg/1 ml", "Ficha técnica VENTOLIN 2 mg/5 ml JARABE"))).toBeTruthy();
    expect(formaTrocada(f("Solução bucal 0.74 mg/ml", "Ficha técnica DICLOFENACO 50 mg COMPRIMIDOS GASTRORRESISTENTES"))).toBeTruthy();
    expect(formaTrocada(f("Solução injetável 10 mg/ml", "Ficha técnica DYNEXAN 20 MG/G GEL BUCAL"))).toBeTruthy();
  });
  it("não avisa quando há uma via em comum, sem dados ou em fichas validadas", () => {
    expect(formaTrocada(f("Comprimido 5 mg; Xarope 1 mg/ml", "Ficha técnica X 5 mg COMPRIMIDOS"))).toBeNull();
    expect(formaTrocada(f("Pomada oftálmica 3 mg/g", "Ficha técnica X COLIRIO"))).toBeNull();
    expect(formaTrocada(f("Associação", "Ficha técnica X"))).toBeNull();
    expect(formaTrocada(f("Pomada retal 4 mg/g", "Ficha técnica X PARCHE TRANSDERMICO", { validada: "2026-12-12" }))).toBeNull();
  });
  it("nenhuma ficha publicada tem a forma trocada", () => {
    const L = readdirSync("edicao").filter((n) => /^g\d\d\.json$/.test(n)).flatMap((n) => JSON.parse(readFileSync(`edicao/${n}`, "utf8")));
    expect(L.filter(formaTrocada).map((x) => x.id)).toEqual([]);
  });
});
