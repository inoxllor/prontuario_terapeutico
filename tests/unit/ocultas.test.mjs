import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { fichasPublicadas } from "../../scripts/lib/versoes.mjs";
import { idsOcultos, semOcultas } from "../../scripts/lib/ocultas.mjs";

const lista = JSON.parse(readFileSync("docs/cobertura/ocultas.json", "utf8")).fichas;
describe("fichas por publicar (docs/cobertura/ocultas.json)", () => {
  it("existem, têm motivo e data, não se repetem e nenhuma está validada", () => {
    const fichas = fichasPublicadas(process.cwd());
    expect(new Set(lista.map((x) => x.id)).size).toBe(lista.length);
    for (const x of lista) {
      expect(fichas.has(x.id), x.id).toBe(true);
      expect(fichas.get(x.id).validada, x.id).toBeUndefined();
      expect(x.motivo).toBeTruthy();
      expect(x.desde).toMatch(/^\d{4}-\d\d-\d\d$/);
    }
  });
  it("retira só as da lista e não mexe no que não é uma lista", () => {
    expect(semOcultas([{ id: "a" }, { id: "b" }], new Set(["a"]))).toEqual([{ id: "b" }]);
    expect(semOcultas(null, new Set(["a"]))).toBeNull();
    expect(idsOcultos("/nao-existe").size).toBe(0);
  });
  it.skipIf(!existsSync("_site/v1"))("não aparecem no site montado, nem na v1", () => {
    const ids = (f) => JSON.parse(readFileSync(f, "utf8")).map((x) => x.id);
    for (const { id } of lista) expect(ids("_site/data/indice.json")).not.toContain(id);
    for (const n of ["06", "07", "09", "11", "13", "14"]) for (const { id } of lista) {
      expect(ids(`_site/data/edicao/g${n}.json`)).not.toContain(id);
      expect(ids(`_site/v1/edicao/g${n}.json`)).not.toContain(id);
    }
  });
});
