import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const SOURCE_HTML = path.join(
  ROOT,
  "context-source",
  "cedro-verde",
  "Propuesta_Integral_Cedro_Verde_Megaseguridad.html"
);
const OUT_ROOT = path.join(ROOT, "public", "images", "clients", "cedro");

const ASSET_TARGETS = [
  { key: "logo_cedro", rel: "logo-cedro-verde.webp", quality: 90, alpha: true },
  { key: "cv001", rel: "planos/cv001.webp", quality: 86 },
  { key: "cv002", rel: "planos/cv002.webp", quality: 86 },
  { key: "cv003", rel: "planos/cv003.webp", quality: 86 },
  { key: "cv004", rel: "planos/cv004.webp", quality: 86 },
  { key: "cv005", rel: "planos/cv005.webp", quality: 86 },
  { key: "cv006", rel: "planos/cv006.webp", quality: 86 },
  { key: "cv007", rel: "planos/cv007.webp", quality: 86 },
  { key: "cv008", rel: "planos/cv008.webp", quality: 86 },
  { key: "cv009", rel: "planos/cv009.webp", quality: 86 },
  { key: "af_vehicular", rel: "anexos/af-vehicular.webp", quality: 84 },
  { key: "af_escaleras", rel: "anexos/af-escaleras.webp", quality: 84 },
  { key: "af_kinder", rel: "anexos/af-kinder.webp", quality: 84 },
  { key: "af_torre4", rel: "anexos/af-torre4.webp", quality: 84 },
  { key: "af_sotano_torre", rel: "anexos/af-sotano-torre.webp", quality: 84 },
  {
    key: "af_ingreso_sotanos",
    rel: "anexos/af-ingreso-sotanos.webp",
    quality: 84,
  },
];

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function parseImgMap(html) {
  const match = html.match(/const\s+IMG_MAP\s*=\s*(\{[\s\S]*?\});/);
  if (!match) {
    throw new Error("IMG_MAP object not found in source HTML.");
  }
  const mapObj = JSON.parse(match[1]);
  return mapObj;
}

async function main() {
  const htmlStat = fs.statSync(SOURCE_HTML);
  const html = fs.readFileSync(SOURCE_HTML, "utf8");
  const imgMap = parseImgMap(html);

  const keysFound = Object.keys(imgMap);
  console.log(`Found ${keysFound.length} keys in IMG_MAP: ${keysFound.join(", ")}`);
  console.log(`Skipping logo_mega (reusing /images/brand/megaseguridad-logo.webp)\n`);

  let totalOutBytes = 0;
  for (const target of ASSET_TARGETS) {
    const dataUri = imgMap[target.key];
    if (!dataUri) {
      throw new Error(`Missing key "${target.key}" in IMG_MAP.`);
    }
    const base64Match = dataUri.match(/^data:image\/[a-zA-Z0-9+.-]+;base64,(.+)$/);
    if (!base64Match) {
      throw new Error(`Invalid data URI format for key "${target.key}".`);
    }
    const buffer = Buffer.from(base64Match[1], "base64");
    const outPath = path.join(OUT_ROOT, target.rel);
    ensureDir(path.dirname(outPath));

    const webpOptions = target.alpha
      ? { quality: target.quality, alphaQuality: 100, effort: 5 }
      : { quality: target.quality, effort: 5 };

    const info = await sharp(buffer).webp(webpOptions).toFile(outPath);
    const stat = fs.statSync(outPath);
    totalOutBytes += stat.size;
    console.log(
      `${target.rel.padEnd(32)} ${(stat.size / 1024).toFixed(1).padStart(7)} KB  (${info.width}x${info.height})`
    );
  }

  const htmlMb = htmlStat.size / (1024 * 1024);
  const outMb = totalOutBytes / (1024 * 1024);
  const savingsPct = (((htmlStat.size - totalOutBytes) / htmlStat.size) * 100).toFixed(1);
  console.log(
    `\nExtracted ${ASSET_TARGETS.length} WebP assets: ${outMb.toFixed(2)} MB total vs ${htmlMb.toFixed(2)} MB source HTML (${savingsPct}% smaller overall).`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
