// Spec §10 quality check: secrets must never reach the browser bundle.
// Run after `npm run build`: searches the client output for key names and key-shaped values.
import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

const dir = path.join(process.argv[2] ?? ".next", "static");
const needles = [/GEMINI_API_KEY/, /REPLICATE_API_TOKEN/, /SUPABASE_SERVICE_ROLE_KEY/, /AIza[\w-]{35}/, /r8_[a-zA-Z0-9]{37}/];
const hits = [];
(function walk(d) {
  for (const f of readdirSync(d)) {
    const p = path.join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(js|mjs|css|html|json)$/.test(f)) {
      const s = readFileSync(p, "utf8");
      for (const n of needles) if (n.test(s)) hits.push(`${p}: ${n}`);
    }
  }
})(dir);
if (hits.length) {
  console.error("Secret names found in client bundle:\n" + hits.join("\n"));
  process.exit(1);
}
console.log(`OK: no secret names in ${dir}`);
