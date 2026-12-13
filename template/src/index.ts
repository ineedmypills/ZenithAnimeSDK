import { defineProvider } from "@zenith-anime/sdk/provider";
import { loadHtml } from "@zenith-anime/sdk/dom";
import "@zenith-anime/sdk/dispatcher";

export default defineProvider({
  async test(context) {
    return {
      success: true,
      message: "Template Provider is operational",
    };
  },

  async probeStatus(context) {
    const mirror = (await context.getSetting("mirror")) || "https://api.example.com";
    return {
      status: "OK",
      isOperational: true,
      details: { mirror },
      latencyMs: 15,
    };
  },

  async executeAction(actionId, context) {
    if (actionId === "ping") {
      const mirror = (await context.getSetting("mirror")) || "https://api.example.com";
      return `Successfully reached mirror: ${mirror}`;
    }
    throw new Error(`Unsupported action: ${actionId}`);
  },

  async getSearch(query, page, pageSize, context) {
    const mirror = (await context.getSetting("mirror")) || "https://api.example.com";
    const url = `${mirror}/search?q=${encodeURIComponent(query)}&page=${page}`;
    const response = await context.fetch(url);
    const html = await response.text();
    const $ = loadHtml(html);

    const items = $(".anime-card")
      .map((_, el) => {
        const $el = $(el);
        const id = $el.attr("data-id") || "";
        const title = $el.find(".title").text().trim();
        const posterUrl = $el.find("img.poster").attr("src") || "";
        const score = parseFloat($el.attr("data-score") || "0") || null;
        const year = parseInt($el.attr("data-year") || "0", 10) || null;
        const totalEpisodes = parseInt($el.attr("data-episodes") || "0", 10) || null;

        return {
          mediaRef: { id, title },
          title,
          posterUrl,
          score,
          year,
          totalEpisodes,
        };
      })
      .get();

    return {
      items,
      hasNextPage: false,
    };
  },

  async getDetails(mediaRef, context) {
    const mirror = (await context.getSetting("mirror")) || "https://api.example.com";
    const url = `${mirror}/anime/${encodeURIComponent(mediaRef.id)}`;
    const response = await context.fetch(url);
    const html = await response.text();
    const $ = loadHtml(html);

    const title = $(".title").text().trim() || mediaRef.title || "Unknown Title";
    const description = $(".description").text().trim();
    const posterUrl = $("img.poster").attr("src");

    return {
      mediaRef,
      title,
      description,
      posterUrl,
      score: 9.14,
      year: 2023,
      totalEpisodes: 28,
      status: "FINISHED",
    };
  },

  async getSources(mediaRef, context) {
    return [
      {
        name: "Original Dub",
        episodes: [
          {
            number: 1,
            title: "Episode 1",
            url: `https://api.example.com/episode/${encodeURIComponent(mediaRef.id)}/1`,
          },
        ],
      },
    ];
  },

  async resolveEpisode(episode, context) {
    const url = episode.url || "https://stream.example.com/master.m3u8";
    return [
      {
        url,
        quality: "1080p",
        isHls: true,
      },
    ];
  },
});
