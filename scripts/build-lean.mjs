// Lean production build: takes the Next.js static export in out/ and swaps the
// React runtime for one small framework-free bundle (scripts/static-entry.ts).
// The HTML stays exactly what Next.js rendered, so content never drifts between
// the two builds; only the framework scripts and the RSC payload are removed.
// three.js stays a separate chunk that loads only on WebGL-capable devices.
//
// Two steps, in this order (npm run build runs both):
//   node scripts/build-lean.mjs bundle   -> esbuild writes the bundle to public/_lean/
//   next build                           -> Next copies public/ into the export
//   node scripts/build-lean.mjs          -> rewrites the exported HTML to load it
// The bundle must exist before next build. Vercel's Next.js adapter records the
// files to deploy during next build, so anything created afterwards (as out/_lean
// once was) never reaches production: the HTML then asked for a missing script and
// the live site ran with no JavaScript at all (December 2026).
import { build } from "esbuild";
import fs from "node:fs";
import path from "node:path";

const publicLean = path.join("public", "_lean");
const out = "out";
const leanDir = path.join(out, "_lean");
const kb = (f) => `${(fs.statSync(f).size / 1024).toFixed(1)} KB`;

if (process.argv[2] === "bundle") {
  fs.rmSync(publicLean, { recursive: true, force: true });
  await build({
    entryPoints: { app: "scripts/static-entry.ts" },
    bundle: true,
    minify: true,
    splitting: true,
    format: "esm",
    target: "es2020",
    outdir: publicLean,
    entryNames: "[name]-[hash]",
    chunkNames: "chunk-[hash]",
    legalComments: "none",
    logLevel: "warning",
  });
  const files = fs.readdirSync(publicLean);
  console.log(`lean bundle: ${files.map((f) => `${f} ${kb(path.join(publicLean, f))}`).join(", ")}`);
  process.exit(0);
}

// HTML step. Refuse to rewrite the pages unless the bundle came through Next's
// public/ copy, so a script the HTML points at can never be missing from the deploy.
const entryFile = fs.existsSync(publicLean) && fs.readdirSync(publicLean).find((f) => /^app-[A-Za-z0-9]+\.js$/.test(f));
if (!entryFile) {
  throw new Error(
    "lean bundle missing from public/_lean: run `node scripts/build-lean.mjs bundle` before `next build`",
  );
}
for (const f of fs.readdirSync(publicLean)) {
  if (!fs.existsSync(path.join(leanDir, f))) {
    throw new Error(`${leanDir}/${f} missing: the bundle must be built before next build so the export includes it`);
  }
}
const entryUrl = `/_lean/${entryFile}`;

const isFrameworkScript = (attrs, body) => /\bsrc="\/_next\//.test(attrs) || /self\.__next_f|\$RC|\$RS|\$RT/.test(body);

function lean(html) {
  // Scripts: keep the pre-paint boot script and JSON-LD, drop the framework.
  html = html.replace(/<script\b([^>]*)>([\s\S]*?)<\/script>/g, (m, attrs, body) =>
    isFrameworkScript(attrs, body) ? "" : m,
  );
  // Preloads of framework chunks.
  html = html.replace(/<link\b[^>]*\bas="script"[^>]*\/?>/g, "");
  html = html.replace(/<link\b[^>]*rel="modulepreload"[^>]*\/?>/g, "");
  // Duplicate font preloads (one from React's resource hoisting, one from the layout).
  const seen = new Set();
  html = html.replace(/<link\b[^>]*rel="preload"[^>]*href="([^"]+)"[^>]*\/?>/g, (m, href) => {
    if (seen.has(href)) return "";
    seen.add(href);
    return m;
  });
  if (/\/_next\/static\/chunks\/[^"]+\.js/.test(html)) throw new Error("framework script left behind");
  return html.replace("</head>", `<script type="module" src="${entryUrl}"></script></head>`);
}

let pages = 0;
let before = 0;
let after = 0;
for (const f of fs.readdirSync(out, { recursive: true })) {
  const file = path.join(out, f);
  if (!file.endsWith(".html") || f.startsWith("_next") || f.startsWith("_lean")) continue;
  const html = fs.readFileSync(file, "utf8");
  const next = lean(html);
  fs.writeFileSync(file, next);
  pages++;
  before += html.length;
  after += next.length;
}

// Framework chunks and RSC payloads are no longer referenced (the CSS stays).
// The chunks directory may not exist (newer Next/Turbopack exports can emit no
// framework .js there); the lean rewrite above already stripped the references,
// so if there is nothing to clean up, skip it.
const chunks = path.join(out, "_next", "static", "chunks");
if (fs.existsSync(chunks)) {
  for (const f of fs.readdirSync(chunks)) if (f.endsWith(".js")) fs.rmSync(path.join(chunks, f));
}
for (const f of fs.readdirSync(out, { recursive: true })) {
  const name = path.basename(f);
  if (name === "index.txt" || (name.startsWith("__next.") && name.endsWith(".txt"))) fs.rmSync(path.join(out, f));
}

const js = fs
  .readdirSync(leanDir)
  .filter((f) => f.endsWith(".js"))
  .map((f) => `${f} ${kb(path.join(leanDir, f))}`);
console.log(
  `lean: ${pages} pages, HTML ${(before / 1024).toFixed(0)} KB -> ${(after / 1024).toFixed(0)} KB; JS: ${js.join(", ")}`,
);
