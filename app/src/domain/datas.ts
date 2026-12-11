/** Datas apresentadas ao utilizador: sempre DD-MM-AAAA (pedido do RG, 2026-12-11). Os dados guardam ISO (AAAA-MM-DD). */
const p2 = (n: number) => String(n).padStart(2, "0");

/** "2026-12-09" ou ISO completo → "09-12-2026". Texto que não é data é devolvido tal como está. */
export function dataPT(v: string | Date | null | undefined): string {
  if (v === null || v === undefined || v === "") return "—";
  if (typeof v === "string") {
    const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(v.trim());
    if (m) return `${m[3]}-${m[2]}-${m[1]}`;
  }
  const d = v instanceof Date ? v : new Date(v);
  return Number.isNaN(d.getTime()) ? String(v) : `${p2(d.getDate())}-${p2(d.getMonth() + 1)}-${d.getFullYear()}`;
}

/** ISO completo → "09-12-2026, 14:05" (hora local). */
export function dataHoraPT(v: string | Date | null | undefined): string {
  if (v === null || v === undefined || v === "") return "data desconhecida";
  const d = v instanceof Date ? v : new Date(v);
  return Number.isNaN(d.getTime()) ? "data desconhecida" : `${dataPT(d)}, ${p2(d.getHours())}:${p2(d.getMinutes())}`;
}
