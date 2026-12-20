// Index local sounds before Next starts. No browser requests for missing files.
import { readdirSync, writeFileSync } from "node:fs";
const files = readdirSync("public/audio").filter(f => /\.(mp3|wav|ogg)$/i.test(f));
writeFileSync("src/lib/sounds.json", JSON.stringify(files, null, 2) + "\n");
