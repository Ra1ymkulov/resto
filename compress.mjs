// compress.mjs
import sharp from "sharp";
import { readdirSync, mkdirSync } from "fs";
import { join } from "path";

const inputDir = "./public/hr";
const outputDir = "./public/hr";

// Создаём папку если нет
mkdirSync(outputDir, { recursive: true });

const files = readdirSync(inputDir).filter((f) =>
  /\.(jpg|jpeg|png|JPG|PNG|JPEG)$/.test(f)
);

console.log(`Найдено ${files.length} картинок...`);

for (const file of files) {
  const input = join(inputDir, file);
  const outputName = file.replace(/\.(jpg|jpeg|png|JPG|PNG|JPEG)$/, ".webp");
  const output = join(outputDir, outputName);

  await sharp(input).webp({ quality: 75 }).toFile(output);

  console.log(`✅ ${file} → ${outputName}`);
}

console.log("Готово! Картинки в папке public/compressed");
