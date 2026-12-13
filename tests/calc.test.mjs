// Teste pentru calculatoarele adăugate în 1.2.0 (IMC, apă orientativă, ora de final a postului) și paritatea i18n.
// Rulare: node tests/calc.test.mjs   (cere playwright; CHROMIUM_PATH opțional)
import path from "node:path";
import fs from "node:fs";
import {fileURLToPath} from "node:url";
import {createRequire} from "node:module";
const require = createRequire(process.env.PW_ROOT || import.meta.url);
const {chromium} = require("playwright");
const DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let ok = 0, bad = 0;
const check = (n, c, x) => { if (c) { ok++; console.log("  ok   " + n); } else { bad++; console.log("  FAIL " + n + (x !== undefined ? "  -> " + JSON.stringify(x) : "")); } };
// paritate i18n: cheile noi există în toate cele 8 limbi
const html = fs.readFileSync(path.join(DIR, "index.html"), "utf8");
const I = JSON.parse(html.match(/^const I18N=(\{.*\});$/m)[1]);
for (const k of ["o.bmi", "o.water", "fa.end", "fa.done"]) check("i18n " + k + " în toate limbile", Object.keys(I).length >= 8 && Object.keys(I).every((l) => typeof I[l][k] === "string" && I[l][k].length > 1));
const keysRo = Object.keys(I.ro);
for (const l of Object.keys(I)) check("i18n " + l + ": aceleași chei ca ro", keysRo.every((k) => k in I[l]) , keysRo.filter((k) => !(k in I[l])).slice(0, 5));
const b = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined, args: ["--no-sandbox"]});
const ctx = await b.newContext({serviceWorkers: "block"});
await ctx.route(/^https?:/, (r) => r.abort());
const p = await ctx.newPage(); const errs = []; p.on("pageerror", (e) => errs.push(e.message));
await p.goto("file://" + path.join(DIR, "index.html")); await p.waitForTimeout(800);
await p.selectOption("#lang", "en");
await p.evaluate(() => document.querySelector('[data-tab="tools"]').click());
await p.fill("#e-age", "40"); await p.fill("#e-w", "80"); await p.fill("#e-h", "180");
const out = await p.textContent("#e-out");
check("IMC 80 kg / 180 cm = 24,7", /24\.7/.test(out), out);
check("apă 80 kg = 2.4–2.8 L", /2\.4.{1,3}2\.8\s*L/.test(out), out);
check("#e-out este regiune live", (await p.getAttribute("#e-out", "aria-live")) === "polite");
await p.fill("#e-w", "120");
check("IMC 120/180 = 37,0 (obezitate → flag)", /37\.0/.test(await p.textContent("#e-out")));
await p.fill("#e-h", "9999");
check("înălțime în afara intervalului: fără IMC, mesaj de interval", !/BMI|Body mass/i.test(await p.textContent("#e-out")));
await p.click("#fa-btn");
const st = await p.textContent("#fa-stage");
check("post pornit: afișează ora de final", /goal reached at \d/.test(st), st);
check("fără erori JS", errs.length === 0, errs);
await b.close();
console.log(`\n${ok} ok, ${bad} eșuate`); process.exit(bad ? 1 : 0);
