/**
 * Aviso de ficha com a marca de um medicamento e o texto de outro (D69): compara a forma das apresentações do Infomed com a
 * do documento citado em `fonte`. Só avisa quando não têm nenhuma via em comum. Não vê diferenças de dosagem nem
 * de forma dentro da mesma via (óvulo e creme vaginal), que precisam de revisão.
 */
const sem = (s) => String(s ?? "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const FORMAS = [
  ["oftálmica", /oftalm|colirio/], ["auricular", /auricular|\botic[ao]s?\b/], ["nasal", /nasal/], ["inalatória", /inala|nebuliz|accuhaler|turbuhaler/],
  ["vaginal", /vagina|ovulo/], ["retal", /retal|rectal|suposit|enema/], ["transdérmica", /transderm/],
  ["bucal", /bucal|gargar|colutor|pastil|chupar|orofaring/], ["parentérica", /injet|inyect|perfus|infusion/],
  ["cutânea", /crem|pomada|\bgel\b|loc(ao|ion)|cutane|champ[ou]|unguent|verniz|espuma/],
  ["oral", /comprimid|capsul|xarope|jarabe|\boral|granulad|saquet|sobre|gotas|grageas|efervesc/],
];
const LOCAIS = ["oftálmica", "auricular", "nasal", "vaginal", "retal", "transdérmica", "bucal"];
function vias(texto) {
  const t = sem(texto), v = new Set(FORMAS.filter(([, re]) => re.test(t)).map(([n]) => n));
  // «pomada oftálmica» e «gotas auriculares» não são cutâneas nem orais.
  if (LOCAIS.some((x) => v.has(x))) { if (!/cutane/.test(t)) v.delete("cutânea"); if (!/comprimid|capsul|xarope|jarabe/.test(t)) v.delete("oral"); }
  return v;
}
/** Devolve as vias de cada lado quando não há nenhuma em comum; `null` se coincidem ou se não dá para saber. */
export function formaTrocada(f) {
  if (f?.validada || !/\[Infomed, [^\]]*\]/.test(f?.apres ?? "")) return null;
  const pt = new Set(f.apres.split(" [Infomed")[0].split(";").flatMap((p) => [...vias(p)]));
  const fonte = vias(String(f.fonte ?? "").split(/Rascunho|Texto /)[0].replace(/\([^)]*\)/g, " "));
  if (!pt.size || !fonte.size || [...pt].some((v) => fonte.has(v))) return null;
  return { apresentacoes: [...pt], fonte: [...fonte] };
}
