import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const folder = process.argv[2];
if (!folder) throw Error("Informe a pasta com as fotos numeradas de 1 a 5");
const store = JSON.parse(readFileSync("app/loja.json", "utf8"));
const photos = [
  [
    "fachada",
    "Fachada da Espantalho Pneus com o painel amarelo da Continental",
  ],
  ["miniaturas", "Coleção de carros em miniatura na vitrine iluminada"],
  ["oficina", "Entrada da oficina com três rampas e setas amarelas no piso"],
  ["recepcao", "Poltronas da recepção junto à vitrine de miniaturas"],
  ["decoracao", "Miniatura vermelha de carro de corrida na coluna da loja"],
];
mkdirSync("public/imagens-reais", { recursive: true });
for (const [i, [slot, alt]] of photos.entries()) {
  const file = ["jpg", "jpeg", "webp", "png"]
    .map((ext) => join(folder, i + 1 + "." + ext))
    .find((path) => existsSync(path));
  if (!file) throw Error("Foto ausente: " + (i + 1));
  const src = "/imagens-reais/" + slot + ".webp";
  const { width, height } = await sharp(file)
    .rotate().resize({width:slot==="oficina"?1920:1440,withoutEnlargement:true})
    .webp({ quality: 86 })
    .toFile("public" + src);
  store.fotos[slot] = { src, width, height, alt };
}
writeFileSync("app/loja.json", JSON.stringify(store, null, 2) + "\n");
