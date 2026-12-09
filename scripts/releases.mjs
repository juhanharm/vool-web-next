// Turns src/content/releases.txt into src/content/releases.json.
import fs from 'node:fs';
const out = {}; let prod, rel, comp;
for (const raw of fs.readFileSync('src/content/releases.txt', 'utf8').split('\n')) {
  const l = raw.trim(); let m;
  if ((m = l.match(/^# (charger|lmc|app|portal)$/))) { prod = out[m[1]] = []; }
  else if (!prod || !l || l.startsWith('# ')) continue;
  else if ((m = l.match(/^## (.+?) \| (\d{4}-\d\d-\d\d)$/))) { rel = { version: m[1], date: m[2], parts: [] }; comp = null; prod.push(rel); }
  else if ((m = l.match(/^### (.+)$/))) { comp = { name: m[1], items: [] }; rel.parts.push(comp); }
  else if ((m = l.match(/^- (?:(new|improved|fixed): )?(.+)$/))) { if (!comp) { comp = { name: '', items: [] }; rel.parts.push(comp); } comp.items.push({ tag: m[1] || '', text: m[2] }); }
  else throw new Error('Unreadable line: ' + l);
}
fs.writeFileSync('src/content/releases.json', JSON.stringify(out, null, 1) + '\n');
console.log(Object.entries(out).map(([k, v]) => `${k}: ${v.length} releases, ${v.flatMap((r) => r.parts).flatMap((p) => p.items).length} items`).join(' · '));
