# Zenith Provider Template

Official template for developing third-party media providers, catalog scrapers, trackers, and subtitle plugins for the [Zenith](https://github.com/ZenithAnimeORG) media player ecosystem.

Zenith providers are written in **TypeScript**, bundled with `esbuild` to a single self-contained JavaScript bundle, and executed in-process by Zenith's isolated **QuickJS** runtime engine with strict 64 MiB heap ceilings and host broker security.

---

## Prerequisites

- **Node.js**: v20 or higher (v22 LTS recommended)
- **npm** or **pnpm**
- *(No Java, Android SDK, or Gradle required for provider development!)*

---

## Getting Started

1. Click **"Use this template"** -> **"Create a new repository"** on GitHub.
2. Clone your repository locally:
   ```bash
   git clone https://github.com/your-username/my-zenith-provider.git
   cd my-zenith-provider
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Run tests:
   ```bash
   npm test
   ```
5. Build and assemble the `.zpk` package:
   ```bash
   npm run package
   ```
   The platform-neutral package will be generated at `dist/template_provider.zpk`.

---

## Project Structure

```
├── manifest.json       # Plugin manifest (metadata, capabilities, network hosts, zpk)
├── settings.json       # Declarative UI settings schema rendered by Zenith Material 3 UI
├── icon.png            # 512x512 PNG icon displayed in Zenith Provider Store
├── package.json        # Dependencies, scripts and author tooling
├── tsconfig.json       # Strict TypeScript configuration
├── esbuild.config.mjs  # Bundler configuration (es2020 IIFE with polyfills, ~50-150 KiB)
├── src/
│   └── index.ts        # Provider implementation (@zenith/sdk/provider, @zenith/sdk/dom)
├── test/
│   ├── fixtures/       # Mock HTML fixtures for deterministic unit testing
│   │   ├── search.html
│   │   └── details.html
│   └── provider.test.ts # Vitest unit tests verifying selectors and IPC dispatcher
└── tools/
    ├── package.mjs     # Node.js .zpk package envelope builder and validator
    ├── verify.mjs      # Envelope boundary and size verification
    └── zpk_tool.py     # Python CLI tool for packaging, catalog indexing, and verification
```

---

## Developing Your Provider

### 1. Configure `manifest.json`
Update `id`, `name`, `version`, `author`, `description`, `capabilities` (`CATALOG`, `MEDIA_SOURCE`, `TORRENT_SOURCE`, `SUBTITLES`, `SKIP_TIMINGS`), and `hosts` (host allowlist for network requests).

### 2. Implement Capabilities in `src/index.ts`
Implement methods declared by your capabilities:
- `getSearch(query, page, pageSize, context)`: Search catalog and parse HTML with Cheerio (`loadHtml`).
- `getDetails(mediaRef, context)`: Extract synopsis, genres, and metadata.
- `getSources(mediaRef, context)`: Provide translation groups and episode lists.
- `resolveEpisode(episode, context)`: Resolve direct video streams (HLS/MP4).

### 3. Parse HTML with In-Bundle Cheerio
Use `loadHtml` from `@zenith/sdk/dom`:
```ts
import { loadHtml } from "@zenith/sdk/dom";

const $ = loadHtml(html);
const title = $(".anime-title").text().trim();
```

### 4. Fetch Network Requests via Host Broker
All network requests MUST use `context.fetch()`:
```ts
const response = await context.fetch("https://api.example.com/search?q=" + encodeURIComponent(query));
const html = await response.text();
```
The Zenith host broker enforces redirect domain allowlists, cookie sessions, user-agent headers, and security bounds.

---

## Packaging and Distribution

To build and verify the `.zpk` package:
```bash
npm run package
npm run verify
```

The resulting `.zpk` archive is completely portable and executes identically on Android, Linux, macOS, and Windows.

---

## Security & Runtime Guarantees

- **In-Process QuickJS Isolation**: Providers execute in dedicated QuickJS runtime instances with a **64 MiB** heap ceiling and strict thread confinement.
- **Preemption & Interrupt Handlers**: Infinite loops or catastrophic regex backtracking are preempted by deadlines.
- **Host Broker Mediation**: Providers cannot access the local filesystem, shell, or arbitrary networks directly; all operations cross the Host Broker gateway.
- **Unsigned Community Model**: Packages do not require cryptographic certificates to install.

---

## License

MIT License. See [LICENSE](LICENSE) for details.
