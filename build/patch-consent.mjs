// One-off, idempotent: swap unconditional GA for consent.js and add a "Cookie settings" footer link.
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { fileURLToPath } from "node:url";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SCRIPT = '<script src="/js/consent.js" defer></script>';
const GA1 = /<script async src="https:\/\/www\.googletagmanager\.com\/gtag\/js\?id=G-KY185RDQ32"><\/script>\s*/;
const GA2 = /<script>window\.dataLayer=window\.dataLayer\|\|\[\];function gtag\(\)\{dataLayer\.push\(arguments\);\}gtag\('js',new Date\(\)\);gtag\('config','G-KY185RDQ32'\);<\/script>\s*/;
const files = execSync("git ls-files --cached --others --exclude-standard -- *.html", { cwd: ROOT }).toString().split("\n").filter(Boolean);
const out = [];
for (const f of files) {
  if (f.startsWith("public/") || f.startsWith("backups/") || !fs.existsSync(path.join(ROOT, f))) continue;
  const p = path.join(ROOT, f);
  let s = fs.readFileSync(p, "utf8");
  if (!s.includes("<footer") || s.includes("consent.js")) continue;
  const o = s;
  s = s.replace(GA1, "").replace(GA2, "");
  s = s.replace('<a href="/terms/">Terms</a></span>', '<a href="/terms/">Terms</a><a href="#cookie-settings" data-cookie-settings>Cookie settings</a></span>');
  s = s.replace("</body>", SCRIPT + "\n</body>");
  if (/googletagmanager|gtag\(/.test(s)) console.log("STILL GA:", f);
  if (s !== o) { fs.writeFileSync(p, s, "utf8"); out.push(f); }
}
console.log(out.length + " html files");
let c = fs.readFileSync(path.join(ROOT, "functions/site-chrome.json"), "utf8");
if (!c.includes("data-cookie-settings")) {
  c = c.replace('<a href=\\"/terms/\\">Terms</a></span>', '<a href=\\"/terms/\\">Terms</a><a href=\\"#cookie-settings\\" data-cookie-settings>Cookie settings</a></span>');
  fs.writeFileSync(path.join(ROOT, "functions/site-chrome.json"), c);
}
console.log("chrome:", c.includes("data-cookie-settings"));
