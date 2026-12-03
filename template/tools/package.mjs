import * as fs from "node:fs";
import * as path from "node:path";
import * as zlib from "node:zlib";
import * as crypto from "node:crypto";
import { validateManifest, validateEnvelope } from "@zenith/sdk/package";

function createZip(entries) {
  const localHeaders = [];
  const centralHeaders = [];
  let offset = 0;

  for (const { name, data } of entries) {
    const nameBuf = Buffer.from(name, "utf-8");
    const compressed = zlib.deflateRawSync(data);
    const crc = zlib.crc32(data);

    // Local file header (30 bytes + name)
    const local = Buffer.alloc(30 + nameBuf.length);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(0, 6);
    local.writeUInt16LE(8, 8); // Deflate
    local.writeUInt16LE(0, 10);
    local.writeUInt16LE(0, 12);
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(compressed.length, 18);
    local.writeUInt32LE(data.length, 22);
    local.writeUInt16LE(nameBuf.length, 26);
    local.writeUInt16LE(0, 28);
    nameBuf.copy(local, 30);

    localHeaders.push(local, compressed);

    // Central directory header (46 bytes + name)
    const central = Buffer.alloc(46 + nameBuf.length);
    central.writeUInt32LE(0x02014b50, 0);
    central.writeUInt16LE(20, 4);
    central.writeUInt16LE(20, 6);
    central.writeUInt16LE(0, 8);
    central.writeUInt16LE(8, 10);
    central.writeUInt16LE(0, 12);
    central.writeUInt16LE(0, 14);
    central.writeUInt32LE(crc, 16);
    central.writeUInt32LE(compressed.length, 20);
    central.writeUInt32LE(data.length, 24);
    central.writeUInt16LE(nameBuf.length, 28);
    central.writeUInt16LE(0, 30);
    central.writeUInt16LE(0, 32);
    central.writeUInt16LE(0, 34);
    central.writeUInt16LE(0, 36);
    central.writeUInt32LE(0, 38);
    central.writeUInt32LE(offset, 42);
    nameBuf.copy(central, 46);

    centralHeaders.push(central);
    offset += local.length + compressed.length;
  }

  const centralDirOffset = offset;
  let centralDirSize = 0;
  for (const c of centralHeaders) centralDirSize += c.length;

  // End of central directory (22 bytes)
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(entries.length, 8);
  eocd.writeUInt16LE(entries.length, 10);
  eocd.writeUInt32LE(centralDirSize, 12);
  eocd.writeUInt32LE(centralDirOffset, 16);
  eocd.writeUInt16LE(0, 20);

  return Buffer.concat([...localHeaders, ...centralHeaders, eocd]);
}

const manifestPath = path.resolve("manifest.json");
if (!fs.existsSync(manifestPath)) {
  console.error("Error: manifest.json not found");
  process.exit(1);
}

const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf-8"));
const manifestValidation = validateManifest(manifest);
if (!manifestValidation.valid) {
  console.error("Error: Invalid manifest.json:\n", manifestValidation.errors.join("\n"));
  process.exit(1);
}

const entrypoint = manifest.entrypoint ?? "index.js";
const entrypointPath = path.resolve("dist", entrypoint);
if (!fs.existsSync(entrypointPath)) {
  console.error(`Error: Entrypoint ${entrypointPath} not found. Run 'npm run build' first.`);
  process.exit(1);
}

const entries = [
  { name: "manifest.json", data: fs.readFileSync(manifestPath) },
  { name: entrypoint, data: fs.readFileSync(entrypointPath) },
];

const settingsPath = path.resolve(manifest.settings ?? "settings.json");
if (fs.existsSync(settingsPath)) {
  entries.push({ name: path.basename(settingsPath), data: fs.readFileSync(settingsPath) });
}

const iconPath = path.resolve(manifest.icon ?? "icon.png");
if (fs.existsSync(iconPath)) {
  entries.push({ name: path.basename(iconPath), data: fs.readFileSync(iconPath) });
}

const assetsDir = path.resolve("assets");
if (fs.existsSync(assetsDir) && fs.statSync(assetsDir).isDirectory()) {
  const walkAssets = (dir) => {
    for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
      const fullPath = path.join(dir, item.name);
      if (item.isDirectory()) {
        walkAssets(fullPath);
      } else if (item.isFile() && /\.(svg|png)$/i.test(item.name)) {
        const rel = path.relative(path.resolve("."), fullPath).replace(/\\/g, "/");
        entries.push({ name: rel, data: fs.readFileSync(fullPath) });
      }
    }
  };
  walkAssets(assetsDir);
}

const envelopeValidation = validateEnvelope(
  entries.map((e) => ({ name: e.name, size: e.data.length })),
  manifest
);

if (!envelopeValidation.valid) {
  console.error("Error: Invalid package envelope:\n", envelopeValidation.errors.join("\n"));
  process.exit(1);
}

const zipBuffer = createZip(entries);
const outDir = path.resolve("dist");
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

const zpkPath = path.join(outDir, `${manifest.id}.zpk`);
fs.writeFileSync(zpkPath, zipBuffer);

const sha256 = crypto.createHash("sha256").update(zipBuffer).digest("hex");
console.log(`[package] Packed ${manifest.name} (${manifest.id}) -> ${zpkPath}`);
console.log(`[package] Archive size: ${(zipBuffer.length / 1024).toFixed(1)} KiB | SHA-256: ${sha256}`);
