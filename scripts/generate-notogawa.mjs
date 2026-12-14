import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
const root = new URL("../", import.meta.url);
for (const [template, output] of [
  ["page.tsx.template", "src/app/notogawa/page.tsx"],
  ["feature.tsx.template", "src/app/components/NotogawaFeature.tsx"],
]) {
  const source = `scripts/notogawa-templates/${template}`;
  const marker = `// GENERATED from ${source} + src/content/notogawa.ts — DO NOT EDIT\n`;
  writeFileSync(fileURLToPath(new URL(output, root)), marker + readFileSync(new URL(source, root), "utf8"));
}
