// Syntax check for the site, run by .github/workflows/check.yml (no dependencies).
// - every .js file in public/ (classic browser scripts) and src/worker.js (ES module)
// - inline <script> blocks in public/*.html
// - every <script src="..."> in public/*.html points to a file that exists
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import vm from "node:vm";

let failed = 0;
const fail = (where, msg) => { failed++; console.error(`::error file=${where}::${msg}`); console.error(`FAIL ${where}: ${msg}`); };

function checkClassic(code, where) {
  try { new vm.Script(code, { filename: where }); }
  catch (e) { fail(where, e.message); return; }
  console.log(`ok   ${where}`);
}

async function checkModule(code, where) {
  try {
    // Parses without running (needs node --experimental-vm-modules).
    new vm.SourceTextModule(code, { identifier: where });
  } catch (e) { fail(where, e.message); return; }
  console.log(`ok   ${where}`);
}

const pub = "public";
for (const f of readdirSync(pub).sort()) {
  const p = join(pub, f);
  if (f.endsWith(".js")) checkClassic(readFileSync(p, "utf8"), p);
  if (f.endsWith(".html")) {
    const html = readFileSync(p, "utf8");
    let n = 0;
    for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
      const attrs = m[1];
      const src = attrs.match(/\bsrc\s*=\s*["']([^"']+)["']/i);
      if (src) {
        const target = src[1];
        if (!/^(https?:)?\/\//.test(target) && !existsSync(join(pub, target.replace(/^\//, "").split(/[?#]/)[0])))
          fail(p, `<script src="${target}"> points to a file that does not exist`);
        continue;
      }
      if (/type\s*=\s*["'](?!text\/javascript|module)/i.test(attrs)) continue; // JSON, templates etc.
      n++;
      if (/type\s*=\s*["']module/i.test(attrs)) await checkModule(m[2], `${p} (inline script ${n})`);
      else checkClassic(m[2], `${p} (inline script ${n})`);
    }
  }
}
await checkModule(readFileSync("src/worker.js", "utf8"), "src/worker.js");

if (failed) { console.error(`\n${failed} problem(s) found`); process.exit(1); }
console.log("\nAll syntax checks passed");
