// One-off, idempotent: add Privacy / Terms links to every footer bar. Usage: node build/patch-legal-links.mjs
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const LEGAL = '<span class="footer__legal"><a href="/privacy/">Privacy</a><a href="/terms/">Terms</a></span>';
const files = execSync("git ls-files --cached --others --exclude-standard -- *.html functions/site-chrome.json", { cwd: ROOT }).toString().split("\n").filter(Boolean);
const changed = [];
for (const f of files) {
  if (f.startsWith("public/") || f.startsWith("backups/")) continue;
  const p = path.join(ROOT, f);
  let s = fs.readFileSync(p, "utf8");
  if (s.includes("footer__legal") || s.includes('href=\\"/privacy/\\"')) continue;
  const std = '<span>snapkodex.com</span></div></footer>';
  const stdJson = '<span>snapkodex.com</span></div></footer>';
  let out = s;
  if (f.endsWith(".json")) {
    out = s.replace(stdJson, LEGAL.replace(/"/g, '\\"') + stdJson);
  } else if (s.includes(std)) {
    out = s.replace(std, LEGAL + std);
  } else {
    out = s.replace(/(<div class="footer__bar"><span class="footer__attrib">[\s\S]*?<span>&copy; \d{4} Snap Kodex<\/span>)(<\/div><\/footer>)/, (_, a, b) => a + LEGAL + b);
  }
  if (out !== s) { fs.writeFileSync(p, out, "utf8"); changed.push(f); }
}
console.log(changed.join("\n"));
console.log(changed.length + " files changed");
