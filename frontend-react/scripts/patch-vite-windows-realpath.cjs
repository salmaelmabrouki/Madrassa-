const fs = require("node:fs");
const path = require("node:path");

const chunksDir = path.join(__dirname, "..", "node_modules", "vite", "dist", "node", "chunks");

if (!fs.existsSync(chunksDir)) {
  process.exit(0);
}

const files = fs.readdirSync(chunksDir).filter((file) => file.endsWith(".js"));

for (const file of files) {
  const fullPath = path.join(chunksDir, file);
  const source = fs.readFileSync(fullPath, "utf8");

  if (!source.includes("function optimizeSafeRealPathSync()")) {
    continue;
  }

  const patched = source.replace(
    /function optimizeSafeRealPathSync\(\) \{[\s\S]*?exec\("net use", \(error, stdout\) => \{[\s\S]*?\n  \}\);\n\}/,
    "function optimizeSafeRealPathSync() {\n  safeRealpathSync = fs__default.realpathSync.native;\n}"
  );

  if (patched !== source) {
    fs.writeFileSync(fullPath, patched);
    console.log(`Patched Vite Windows realpath helper in ${file}`);
  }
}
