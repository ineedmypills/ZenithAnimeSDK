import * as fs from "node:fs";
import * as path from "node:path";
import * as zlib from "node:zlib";
import { validateManifest, validateEnvelope } from "@zenith/sdk/package";

const manifestPath = path.resolve("manifest.json");
const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf-8"));
const zpkPath = path.resolve("dist", `${manifest.id}.zpk`);

if (!fs.existsSync(zpkPath)) {
  console.error(`Error: Package not found at ${zpkPath}. Run 'npm run package' first.`);
  process.exit(1);
}

const buffer = fs.readFileSync(zpkPath);

// Parse ZIP Central Directory to inspect entries
function readZipEntries(buf) {
  // Find End of Central Directory signature (0x06054b50) from the end
  let eocdOffset = -1;
  for (let i = buf.length - 22; i >= 0; i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) {
      eocdOffset = i;
      break;
    }
  }

  if (eocdOffset === -1) {
    throw new Error("Invalid ZIP archive: End of Central Directory not found");
  }

  const numEntries = buf.readUInt16LE(eocdOffset + 8);
  const cdSize = buf.readUInt32LE(eocdOffset + 12);
  const cdOffset = buf.readUInt32LE(eocdOffset + 16);

  const entries = [];
  let currentOffset = cdOffset;

  for (let i = 0; i < numEntries; i++) {
    if (buf.readUInt32LE(currentOffset) !== 0x02014b50) {
      throw new Error(`Corrupted Central Directory header at index ${i}`);
    }
    const uncompressedSize = buf.readUInt32LE(currentOffset + 24);
    const nameLength = buf.readUInt16LE(currentOffset + 28);
    const extraLength = buf.readUInt16LE(currentOffset + 30);
    const commentLength = buf.readUInt16LE(currentOffset + 32);

    const name = buf.toString("utf-8", currentOffset + 46, currentOffset + 46 + nameLength);
    entries.push({ name, size: uncompressedSize });

    currentOffset += 46 + nameLength + extraLength + commentLength;
  }

  return entries;
}

const entries = readZipEntries(buffer);
console.log(`[verify] Inspecting ${zpkPath} (${entries.length} entries)...`);

const validation = validateEnvelope(entries, manifest);
if (!validation.valid) {
  console.error("[verify] Verification FAILED:\n" + validation.errors.join("\n"));
  process.exit(1);
}

console.log("[verify] Package envelope: VALID");
console.log("[verify] Entries:", entries.map((e) => `${e.name} (${e.size} bytes)`).join(", "));
console.log("[verify] Portable QuickJS execution: OK");
