/** Conferência das interações propostas pelo Gemini com a secção 4.5 (D55), com os erros reais do PR 166. */
import { describe, it, expect } from "vitest";
import { execFileSync } from "node:child_process";

const conferir = (item, texto, dci = "x") => JSON.parse(execFileSync("python3", ["-c", `import sys, json
sys.path.insert(0, "scripts")
from verificar_interacoes import conferir
D = json.loads(sys.argv[1])
print(json.dumps(conferir(D["i"], D["t"], D["d"])))`, JSON.stringify({ i: item, t: texto, d: dci })], { encoding: "utf8" }));

const HIPERICO = "Por lo tanto, no deben utilizarse preparaciones herbales que contengan Hipérico en combinación con ritonavir. Los niveles de ritonavir pueden incrementarse con la interrupción del Hipérico.";

describe("conferir interações (D55)", () => {
  it("não aceita o sentido trocado do hipericão com o ritonavir: fica só a proibição da fonte", () => {
    const item = (cit) => conferir(["hipericao", "↑ concentração de ritonavir; interromper o hipericão", 3, cit], HIPERICO, "ritonavir");
    expect(item(HIPERICO)[0]).toEqual(["hipericao", "Associação não recomendada", 3]);
    expect(item(HIPERICO.split(". ")[1])[1]).toMatch(/não diz «↑»/);
  });
  it("recusa o ritonavir quando o efeito é da associação", () => {
    const t = "Lopinavir / ritonavir 400 mg/100 mg dos veces al día. Disminuyen las concentraciones de amprenavir. No se recomienda el uso concomitante.";
    expect(conferir(["ritonavir", "↓ concentração de amprenavir; não recomendado", 3, t], t, "fosamprenavir")[1]).toMatch(/não é citado por si/);
    expect(conferir(["lopinavir", "x", 3, t], t)[1]).toMatch(/não é citado por si/);
  });
  it("recusa um efeito que é sobre um terceiro fármaco", () => {
    const t = "A coadministração de velpatasvir com efavirenz reduz as concentrações de velpatasvir e não é recomendada.";
    expect(conferir(["efavirenz", "↓ concentração de velpatasvir; não recomendado", 3, t], t, "Tenofovir")[1]).toMatch(/outro fármaco/);
  });
  it("aceita uma interação provada, em português ou em espanhol", () => {
    const pt = "O fluconazol aumenta a concentração de fenitoína. Vigiar os níveis séricos.";
    expect(conferir(["fluconazol", "↑ concentração de fenitoína; vigiar os níveis", 2, pt], `Outros. ${pt} Fim.`, "Fenitoína")[0]).toEqual(["fluconazol", "↑ concentração de fenitoína; vigiar os níveis", 2]);
    const es = "La rifampicina disminuye las concentraciones de nevirapina, por lo que no se recomienda su uso conjunto.";
    expect(conferir(["rifampicina", "↓ concentração de nevirapina; não recomendado", 3, es], es.replace(" conjunto", "\n conjunto"), "Nevirapina")[0][2]).toBe(3);
  });
  it("recusa citação inventada, setas ilegíveis e gravidade 3 sem proibição", () => {
    const t = "O itraconazol aumenta a concentração plasmática do fármaco; vigiar.";
    expect(conferir(["itraconazol", "↑ concentração do fármaco", 2, "O itraconazol reduz muito a concentração plasmática."], t)[1]).toMatch(/não está na secção/);
    expect(conferir(["itraconazol", "↑ concentração do fármaco", 3, t], t)[1]).toMatch(/gravidade 3/);
    const s = "Itraconazol 200 mg: Fármaco AUC ? 52%, aumentar a vigilância";
    expect(conferir(["itraconazol", "↑ fármaco", 2, s], s)[1]).toMatch(/ilegíveis/);
  });
  it("recusa efeitos em espanhol", () => {
    const t = "Alfuzosina está contraindicada en combinación debido a la posibilidad de arritmias.";
    expect(conferir(["alfuzosina", "contraindicada en combinación debido al riesgo de arritmias", 3, t], t)[1]).toMatch(/por traduzir/);
  });
  it("sobe para gravidade 3 quando a fonte contraindica", () => {
    const t = "A administração concomitante com pimozida está contraindicada por risco de arritmias.";
    expect(conferir(["pimozida", "Risco de arritmias", 2, t], t)[0][2]).toBe(3);
  });
});
