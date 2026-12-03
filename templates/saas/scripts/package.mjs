// Gera velino-prototype.zip com o conteúdo de dist/ na raiz do zip —
// o formato que o Velino aceita no upload de versão (index.html na raiz).
import AdmZip from "adm-zip";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");

if (!existsSync(join(dist, "index.html"))) {
  console.error("dist/index.html não encontrado. Rode `npm run build` antes.");
  process.exit(1);
}

const zip = new AdmZip();
zip.addLocalFolder(dist);
const out = join(root, "velino-prototype.zip");
zip.writeZip(out);
console.log(`Pacote criado: ${out}`);
