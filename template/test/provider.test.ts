import { describe, it, expect } from "vitest";
import * as fs from "node:fs";
import * as path from "node:path";
import providerExport from "../src/index.js";
import { ProviderContext, FetchResponse, FetchHeaders } from "@zenith-anime/sdk";

declare global {
  var __zenith_dispatch: ((requestJson: string) => Promise<string>) | undefined;
  var __zenith_host_fetch: ((requestJson: string) => Promise<string>) | undefined;
}

const searchHtml = fs.readFileSync(path.resolve("test/fixtures/search.html"), "utf-8");
const detailsHtml = fs.readFileSync(path.resolve("test/fixtures/details.html"), "utf-8");

class MockProviderContext extends ProviderContext {
  constructor(private readonly responses: Record<string, string> = {}) {
    super("template_provider", { mirror: "https://api.example.com" });
  }

  override async fetch(url: string, init?: any): Promise<FetchResponse> {
    let body = "";
    if (url.includes("/search")) {
      body = this.responses.search ?? searchHtml;
    } else if (url.includes("/anime/")) {
      body = this.responses.details ?? detailsHtml;
    } else {
      body = "OK";
    }

    const headers = new FetchHeaders({ "content-type": "text/html" });
    return {
      status: 200,
      statusText: "OK",
      ok: true,
      headers,
      async text() {
        return body;
      },
      async json<T = any>() {
        return JSON.parse(body) as T;
      },
    };
  }
}

function createMockContext(responses: Record<string, string> = {}): ProviderContext {
  return new MockProviderContext(responses);
}

describe("Template Provider", () => {
  const provider = providerExport.definition;

  it("returns success for test probe", async () => {
    const context = createMockContext();
    const result = await provider.test!(context);
    expect(result.success).toBe(true);
    expect(result.message).toContain("Template Provider is operational");
  });

  it("probes status and reports active mirror", async () => {
    const context = createMockContext();
    const result = await provider.probeStatus!(context);
    expect(result.status).toBe("OK");
    expect(result.details?.mirror).toBe("https://api.example.com");
  });

  it("executes ping action successfully", async () => {
    const context = createMockContext();
    const result = await provider.executeAction!("ping", context);
    expect(result).toContain("Successfully reached mirror");
  });

  it("parses catalog search results using in-bundle Cheerio", async () => {
    const context = createMockContext();
    const result = await provider.getSearch!("Frieren", 1, 20, context);

    expect(result.hasNextPage).toBe(false);
    expect(result.items).toHaveLength(2);

    const first = result.items[0];
    expect(first.mediaRef.id).toBe("frieren-1");
    expect(first.title).toBe("Frieren: Beyond Journey's End");
    expect(first.score).toBe(9.14);
    expect(first.year).toBe(2023);
    expect(first.totalEpisodes).toBe(28);

    const second = result.items[1];
    expect(second.mediaRef.id).toBe("apothecary-1");
    expect(second.title).toBe("The Apothecary Diaries");
    expect(second.score).toBe(8.85);
  });

  it("fetches and extracts media details", async () => {
    const context = createMockContext();
    const result = await provider.getDetails!(
      { id: "frieren-1", title: "Frieren" },
      context
    );

    expect(result.title).toBe("Frieren: Beyond Journey's End");
    expect(result.description).toContain("An elf and her companions");
    expect(result.score).toBe(9.14);
    expect(result.status).toBe("FINISHED");
  });

  it("returns video sources and episode listings", async () => {
    const context = createMockContext();
    const sources = await provider.getSources!(
      { id: "frieren-1", title: "Frieren" },
      context
    );

    expect(sources).toHaveLength(1);
    expect(sources[0].name).toBe("Original Dub");
    expect(sources[0].episodes).toHaveLength(1);
    expect(sources[0].episodes[0].number).toBe(1);
  });

  it("resolves episode stream to playable 1080p media stream", async () => {
    const context = createMockContext();
    const streams = await provider.resolveEpisode!(
      { number: 1, url: "https://stream.example.com/frieren/ep1.m3u8" },
      context
    );

    expect(streams).toHaveLength(1);
    expect(streams[0].quality).toBe("1080p");
    expect(streams[0].isHls).toBe(true);
    expect(streams[0].url).toBe("https://stream.example.com/frieren/ep1.m3u8");
  });

  it("executes operations through the global __zenith_dispatch IPC gateway", async () => {
    expect(globalThis.__zenith_dispatch).toBeDefined();

    // Wire mock host fetch for __zenith_host_fetch handling both search and anime details
    globalThis.__zenith_host_fetch = async (reqJson: string) => {
      const req = JSON.parse(reqJson);
      const url = req.url ?? "";
      let body = "OK";
      if (url.includes("/search")) {
        body = searchHtml;
      } else if (url.includes("/anime/")) {
        body = detailsHtml;
      }
      return JSON.stringify({
        statusCode: 200,
        headers: { "content-type": "text/html" },
        body,
      });
    };

    // 1. Test probe
    const testRes = JSON.parse(await globalThis.__zenith_dispatch!(JSON.stringify({ type: "Test" })));
    expect(testRes.type).toBe("Success");
    expect(testRes.value?.result?.success).toBe(true);
    expect(testRes.value?.result?.message).toContain("Template Provider is operational");

    // 2. ProbeStatus
    const statusRes = JSON.parse(await globalThis.__zenith_dispatch!(JSON.stringify({ type: "ProbeStatus" })));
    expect(statusRes.type).toBe("Success");
    expect(statusRes.value?.result?.status).toBe("OK");
    expect(statusRes.value?.result?.isOperational).toBe(true);

    // 3. ExecuteAction
    const actionRes = JSON.parse(await globalThis.__zenith_dispatch!(JSON.stringify({ type: "ExecuteAction", actionId: "ping" })));
    expect(actionRes.type).toBe("Success");
    expect(actionRes.value?.result).toContain("Successfully reached mirror");

    // 4. CatalogSearch
    const searchRes = JSON.parse(await globalThis.__zenith_dispatch!(JSON.stringify({
      type: "CatalogSearch",
      query: "Frieren",
      page: 1,
      pageSize: 20,
    })));
    expect(searchRes.type).toBe("Success");
    expect(searchRes.value?.type).toBe("CatalogSearch");
    expect(searchRes.value?.result?.items).toHaveLength(2);
    expect(searchRes.value?.result?.items[0]?.title).toBe("Frieren: Beyond Journey's End");

    // 5. CatalogDetails
    const detailsRes = JSON.parse(await globalThis.__zenith_dispatch!(JSON.stringify({
      type: "CatalogDetails",
      mediaRef: { id: "frieren-1", title: "Frieren" },
    })));
    expect(detailsRes.type).toBe("Success");
    expect(detailsRes.value?.result?.title).toBe("Frieren: Beyond Journey's End");
    expect(detailsRes.value?.result?.score).toBe(9.14);

    // 6. MediaSources
    const sourcesRes = JSON.parse(await globalThis.__zenith_dispatch!(JSON.stringify({
      type: "MediaSources",
      mediaRef: { id: "frieren-1", title: "Frieren" },
    })));
    expect(sourcesRes.type).toBe("Success");
    expect(sourcesRes.value?.result).toHaveLength(1);
    expect(sourcesRes.value?.result[0]?.name).toBe("Original Dub");

    // 7. ResolveEpisode
    const resolveRes = JSON.parse(await globalThis.__zenith_dispatch!(JSON.stringify({
      type: "ResolveEpisode",
      episode: { number: 1, url: "https://stream.example.com/frieren/ep1.m3u8" },
    })));
    expect(resolveRes.type).toBe("Success");
    expect(resolveRes.value?.result).toHaveLength(1);
    expect(resolveRes.value?.result[0]?.quality).toBe("1080p");
    expect(resolveRes.value?.result[0]?.isHls).toBe(true);

    // 8. Graceful error on unsupported operation
    const errorRes = JSON.parse(await globalThis.__zenith_dispatch!(JSON.stringify({ type: "InvalidOperation" })));
    expect(errorRes.type).toBe("Failed");
    expect(errorRes.code).toBe("PROVIDER_FAILURE");
  });
});
