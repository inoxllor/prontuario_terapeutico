// Hook PreToolUse: trava ações que só o RG pode fazer. Sai com 2 para bloquear.
import { readFileSync } from "node:fs";
import { execSync } from "node:child_process";
const { tool_name, tool_input: t = {} } = JSON.parse(readFileSync(0, "utf8"));
const travar = (m) => { console.error(m); process.exit(2); };
if (tool_name === "Bash") {
  for (const c of (t.command ?? "").split(/&&|\|\||[;\n|]/)) {
    if (/\bgit\b.*\bpush\b/.test(c)) {
      if (/(\s|:|\/)\+?(main|master)(\s|$)/.test(c)) travar("Push para a main: usar branch e PR.");
      let ramo = ""; try { ramo = execSync("git branch --show-current", { stdio: ["ignore", "pipe", "ignore"] }).toString().trim(); } catch {}
      if (/^(main|master)$/.test(ramo)) travar("Está na main: criar uma branch antes do push.");
    }
    if (/\bgh\s+pr\s+merge\b/.test(c) && !/--auto\b/.test(c)) travar("Merge manual: só automerge (--auto).");
  }
}
if (/^(Edit|Write)$/.test(tool_name) && /(edicao\/.*\.json|farmacos\.json|index\.html)$/.test(t.file_path ?? "")) {
  let antes = t.old_string ?? ""; if (tool_name === "Write") try { antes = readFileSync(t.file_path, "utf8"); } catch {}
  const campos = (s) => (s.match(/["']?\b(validada|revisor)\b["']?\s*:\s*["'][^"']*["']/g) ?? []).sort().join("|");
  if (campos(antes) !== campos(t.new_string ?? t.content ?? "")) travar("Só o RG altera validada/revisor (D34).");
}
