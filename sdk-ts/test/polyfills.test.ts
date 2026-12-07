import { describe, it, expect, vi } from "vitest";
import { defineProvider, handleZenithDispatch } from "../src/index.js";

describe("QuickJS polyfills & CatalogFilters discriminator", () => {
  it("normalizes CatalogFilter kind discriminator from type in handleZenithDispatch", async () => {
    defineProvider({
      async getFilters() {
        return [
          {
            name: "Catalog",
            filters: [
              {
                type: "select",
                id: "sort",
                name: "Sort",
                options: ["top", "rating"],
                defaultIndex: 0,
              },
              {
                type: "multi_select",
                id: "genres",
                name: "Genres",
                options: ["Action", "Drama"],
              },
            ],
          },
        ];
      },
    });

    const raw = await handleZenithDispatch(JSON.stringify({ type: "CatalogFilters" }));
    const parsed = JSON.parse(raw);
    expect(parsed.kind).toBe("Success");
    expect(parsed.value.kind).toBe("CatalogFilterList");
    expect(parsed.value.groups).toHaveLength(1);
    expect(parsed.value.groups[0].filters[0].kind).toBe("select");
    expect(parsed.value.groups[0].filters[0].type).toBe("select");
    expect(parsed.value.groups[0].filters[1].kind).toBe("multi_select");
  });

  it("installs functional URL and URLSearchParams when missing on globalThis", async () => {
    const origURL = globalThis.URL;
    const origUSP = globalThis.URLSearchParams;
    try {
      delete (globalThis as any).URL;
      delete (globalThis as any).URLSearchParams;
      vi.resetModules();
      await import("../src/polyfills.js");

      const params = new URLSearchParams("?a=1&b=hello+world&a=2");
      expect(params.get("a")).toBe("1");
      expect(params.getAll("a")).toEqual(["1", "2"]);
      expect(params.get("b")).toBe("hello world");
      params.set("a", "9");
      expect(params.getAll("a")).toEqual(["9"]);

      const u = new URL("/api/v1/search?q=Frieren#top", "https://anilibria.top:8443/old/page");
      expect(u.protocol).toBe("https:");
      expect(u.hostname).toBe("anilibria.top");
      expect(u.port).toBe("8443");
      expect(u.host).toBe("anilibria.top:8443");
      expect(u.origin).toBe("https://anilibria.top:8443");
      expect(u.pathname).toBe("/api/v1/search");
      expect(u.searchParams.get("q")).toBe("Frieren");
      expect(u.hash).toBe("#top");
    } finally {
      globalThis.URL = origURL;
      globalThis.URLSearchParams = origUSP;
    }
  });

  it("installs terminating, accurate atob and btoa when missing on globalThis", async () => {
    const origAtob = globalThis.atob;
    const origBtoa = globalThis.btoa;
    try {
      delete (globalThis as any).atob;
      delete (globalThis as any).btoa;
      vi.resetModules();
      await import("../src/polyfills.js");

      const sample = "https://cloud2.solodcdn.com/useruploads/test/720.mp4:hls:manifest.m3u8";
      const encoded = globalThis.btoa(sample);
      expect(globalThis.atob(encoded)).toBe(sample);
      expect(globalThis.atob(encoded.replace(/=+$/, ""))).toBe(sample);
    } finally {
      globalThis.atob = origAtob;
      globalThis.btoa = origBtoa;
    }
  });
});
