import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import {
  createZipBuffer,
  generateRepoIndex,
  packageProviders,
  verifySinglePackage,
} from "../src/cli.js";
import { handleZenithDispatch } from "../src/dispatcher.js";
import { defineBookmarkImporter } from "../src/bookmark-importer.js";

const tmpDirs: string[] = [];

function makeTempDir(prefix: string): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), prefix));
  tmpDirs.push(dir);
  return dir;
}

afterEach(() => {
  while (tmpDirs.length > 0) {
    const dir = tmpDirs.pop()!;
    fs.rmSync(dir, { recursive: true, force: true });
  }
  (globalThis as any).__zenith_provider_id = undefined;
  (globalThis as any).__zenith_bookmark_importer = undefined;
});

describe("@zenith/sdk CLI tooling", () => {
  it("packages, verifies, and indexes a portable QuickJS provider", () => {
    const root = makeTempDir("zenith-sdk-cli-");
    const providerDir = path.join(root, "providers", "demo");
    const outDir = path.join(root, "dist");
    fs.mkdirSync(path.join(providerDir, "dist"), { recursive: true });
    fs.mkdirSync(path.join(providerDir, "locales"), { recursive: true });

    const manifest = {
      id: "demo_provider",
      name: "Demo Provider",
      version: "1.0.0",
      sdkVersion: "0.1.0",
      packageFormat: "zpk",
      moduleApiVersion: "1.0.0",
      entrypoint: "index.js",
      capabilities: ["CATALOG"],
      hosts: ["example.com"],
      entry: { js: "index.js" },
    };
    fs.writeFileSync(path.join(providerDir, "manifest.json"), JSON.stringify(manifest, null, 2));
    fs.writeFileSync(path.join(providerDir, "dist", "index.js"), "globalThis.__demo = true;");
    fs.writeFileSync(
      path.join(providerDir, "locales", "ru.json"),
      JSON.stringify({ name: "Демо", description: "Описание" })
    );
    fs.writeFileSync(path.join(providerDir, "icon.png"), Buffer.from([0x89, 0x50, 0x4e, 0x47]));

    const artifacts = packageProviders({ providersDir: path.join(root, "providers"), outDir });
    expect(artifacts).toHaveLength(1);
    expect(artifacts[0].id).toBe("demo_provider");

    const verified = verifySinglePackage(artifacts[0].zpkPath);
    expect(verified.manifest.id).toBe("demo_provider");
    expect((verified.manifest as any).i18n.ru.name).toBe("Демо");

    const indexPath = path.join(outDir, "index.json");
    const indexRes = generateRepoIndex({
      repoDir: outDir,
      output: indexPath,
      baseUrl: "https://example.com/pages",
      artifactBaseUrl: "https://github.com/org/repo/releases/download/v1.0.0",
    });
    expect(indexRes.count).toBe(1);

    const catalog = JSON.parse(fs.readFileSync(indexPath, "utf-8"));
    expect(catalog.version).toBe(2);
    expect(catalog.providers).toHaveLength(1);
    expect(catalog.providers[0].id).toBe("demo_provider");
    expect(catalog.providers[0].artifact.url).toBe(
      "https://github.com/org/repo/releases/download/v1.0.0/demo_provider.zpk"
    );
    expect(catalog.providers[0].artifact.sha256).toBe(artifacts[0].sha256);
    expect(catalog.providers[0].androidArtifact).toBeUndefined();
    expect(catalog.providers[0].desktopArtifact).toBeUndefined();
    expect(catalog.providers[0].icon).toBe("https://example.com/pages/icons/demo_provider.png");
    expect(catalog.providers[0].entryClass).toBeUndefined();
    expect(fs.existsSync(path.join(outDir, "catalog.json"))).toBe(false);
    expect(fs.existsSync(path.join(outDir, "icons", "demo_provider.png"))).toBe(true);
  });

  it("rejects .zpk containing forbidden native binaries", () => {
    const root = makeTempDir("zenith-sdk-bad-");
    const badZpk = path.join(root, "bad.zpk");
    const manifest = {
      id: "bad_provider",
      name: "Bad",
      version: "1.0.0",
      sdkVersion: "0.1.0",
      packageFormat: "zpk",
      moduleApiVersion: "1.0.0",
      entrypoint: "index.js",
      capabilities: ["CATALOG"],
      hosts: ["example.com"],
    };
    const zip = createZipBuffer([
      { name: "manifest.json", data: Buffer.from(JSON.stringify(manifest)) },
      { name: "index.js", data: Buffer.from("console.log('ok');") },
      { name: "provider.jar", data: Buffer.from("PK") },
    ]);
    fs.writeFileSync(badZpk, zip);

    expect(() => verifySinglePackage(badZpk)).toThrow(/forbidden/i);
  });

  it("dispatches ImportBackup with raw UTF-8 content and uses __zenith_provider_id", async () => {
    (globalThis as any).__zenith_provider_id = "anixart";
    defineBookmarkImporter({
      supportedExtensions: ["csv"],
      async preview(source) {
        return { sampleLines: await source.readHeaderAndSample(2), detectedFormat: "csv" };
      },
      async *readBookmarks(source) {
        for await (const row of source.readCsvRows()) {
          yield {
            title: row.title,
            status: "COMPLETED",
            episodesWatched: Number(row.ep),
          };
        }
      },
    });

    const raw = await handleZenithDispatch(
      JSON.stringify({
        type: "ImportBackup",
        content: "title,ep\nFrieren,28\nDandadan,12",
      })
    );
    const parsed = JSON.parse(raw);
    expect(parsed.kind).toBe("Success");
    expect(parsed.value.kind).toBe("ImportData");
    expect(parsed.value.result.sourceName).toBe("anixart");
    expect(parsed.value.result.entries).toHaveLength(2);
    expect(parsed.value.result.entries[0].title).toBe("Frieren");
  });
});
