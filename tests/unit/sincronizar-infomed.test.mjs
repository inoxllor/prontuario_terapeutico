import { describe, expect, it } from "vitest";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { gzipSync } from "node:zlib";

const linha = (cft, dci, nome, forma, dosagem) => ({ cft, dci, nome, forma, dosagem, titular: "T", generico: "Não", aim: "Autorizado", comerc: "Comercializado" });

describe("sincronização com o Infomed (sem alterar fichas)", () => {
  const dir = mkdtempSync(join(tmpdir(), "sinc-"));
  const cat = join(dir, "c.json.gz"), json = join(dir, "s.json");
  writeFileSync(cat, gzipSync(JSON.stringify({ gerado: "2026-12-28", subgrupos: {}, linhas: [
    linha("18.1", "Vacina contra o vírus Chikungunya (vivo, atenuado)", "Ixchiq", "Pó e solvente para solução injetável", ">= 3.0 log10 TCID50/0.5 ml"),
    linha("18.1", "Vacina contra o vírus chikungunya (recombinante, adsorvida)", "Vimkunya", "Suspensão injetável em seringa pré-cheia", "40 µg/0.8ml"),
    linha("16.3", "Bacilo Calmette-Guérin", "OncoTICE", "Pó para líquido para irrigação vesical", "2 - 8 x10e8 UFC de Tice BCG"),
  ] })));
  execFileSync("node", ["scripts/infomed/sincronizar.mjs", "--catalogo", cat, "--md", join(dir, "s.md"), "--json", json]);
  const por = new Map(JSON.parse(readFileSync(json, "utf8")).fichas.map((r) => [r.id, r]));

  it("não junta a vacina recombinante à ficha da vacina viva atenuada", () => {
    expect(por.get("vacina-contra-o-virus-chikungunya-vivo-atenuado").marcas).toMatch(/^Ixchiq \[/);
  });
  it("não retira um medicamento que já está na ficha e continua comercializado", () => {
    expect(por.get("bacilo-calmette-guerin").marcas).toContain("OncoTICE");
  });
});
