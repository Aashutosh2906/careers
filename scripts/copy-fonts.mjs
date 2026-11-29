// Copies the self-hosted font files from the @fontsource-variable packages into public/fonts.
// Run with: npm run fonts (only needed again after updating the font packages).
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "public", "fonts");
mkdirSync(out, { recursive: true });

const files = [
  ["bricolage-grotesque", "bricolage-grotesque-latin-wght-normal.woff2"],
  ["bricolage-grotesque", "bricolage-grotesque-latin-ext-wght-normal.woff2"],
  ["inter", "inter-latin-wght-normal.woff2"],
  ["inter", "inter-latin-ext-wght-normal.woff2"],
  ["noto-sans-devanagari", "noto-sans-devanagari-devanagari-wght-normal.woff2"],
];

for (const [pkg, file] of files) {
  copyFileSync(join(root, "node_modules", "@fontsource-variable", pkg, "files", file), join(out, file));
  console.log("copied", file);
}
