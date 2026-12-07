/**
 * Standard Web polyfills for QuickJS runtime environment where atob and btoa
 * are not built-in.
 */
if (typeof globalThis !== "undefined") {
  const b64chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";

  if (typeof globalThis.atob === "undefined") {
    globalThis.atob = function (input: string): string {
      const str = String(input ?? "").replace(/[\t\n\f\r ]+/g, "").replace(/=+$/, "");
      if (str.length % 4 === 1) {
        throw new Error("Invalid character: the string to be decoded is not correctly encoded.");
      }
      let output = "";
      let bc = 0;
      let bs = 0;
      for (let idx = 0; idx < str.length; idx++) {
        const buffer = b64chars.indexOf(str.charAt(idx));
        if (buffer === -1) {
          throw new Error("Invalid character: the string to be decoded is not correctly encoded.");
        }
        bs = bc % 4 ? bs * 64 + buffer : buffer;
        if (bc++ % 4) {
          output += String.fromCharCode(255 & (bs >> ((-2 * bc) & 6)));
        }
      }
      return output;
    };
  }

  if (typeof globalThis.btoa === "undefined") {
    globalThis.btoa = function (input: string): string {
      const str = String(input ?? "");
      let output = "";
      for (
        let block = 0, charCode = 0, idx = 0, map = b64chars;
        str.charAt(idx | 0) || ((map = "="), idx % 1);
        output += map.charAt(63 & (block >> (8 - (idx % 1) * 8)))
      ) {
        charCode = str.charCodeAt((idx += 3 / 4));
        if (charCode > 0xff) {
          throw new Error("btoa failed: string contains character outside Latin1 range");
        }
        block = (block << 8) | charCode;
      }
      return output;
    };
  }

  if (typeof (globalThis as any).URLSearchParams === "undefined") {
    class PolyfillURLSearchParams {
      private entriesList: Array<[string, string]> = [];

      constructor(init?: string | Record<string, string> | Array<[string, string]> | PolyfillURLSearchParams) {
        if (!init) return;
        if (typeof init === "string") {
          const query = init.startsWith("?") ? init.slice(1) : init;
          if (!query) return;
          for (const part of query.split("&")) {
            if (!part) continue;
            const eqIdx = part.indexOf("=");
            const rawKey = eqIdx >= 0 ? part.slice(0, eqIdx) : part;
            const rawVal = eqIdx >= 0 ? part.slice(eqIdx + 1) : "";
            const decode = (s: string) => {
              try {
                return decodeURIComponent(s.replace(/\+/g, " "));
              } catch {
                return s;
              }
            };
            this.entriesList.push([decode(rawKey), decode(rawVal)]);
          }
        } else if (Array.isArray(init)) {
          for (const [k, v] of init) {
            this.entriesList.push([String(k), String(v)]);
          }
        } else if (init instanceof PolyfillURLSearchParams) {
          for (const [k, v] of init.entriesList) {
            this.entriesList.push([k, v]);
          }
        } else if (typeof init === "object") {
          for (const [k, v] of Object.entries(init)) {
            this.entriesList.push([String(k), String(v)]);
          }
        }
      }

      append(name: string, value: string): void {
        this.entriesList.push([String(name), String(value)]);
      }

      delete(name: string): void {
        const key = String(name);
        this.entriesList = this.entriesList.filter(([k]) => k !== key);
      }

      get(name: string): string | null {
        const key = String(name);
        const found = this.entriesList.find(([k]) => k === key);
        return found ? found[1] : null;
      }

      getAll(name: string): string[] {
        const key = String(name);
        return this.entriesList.filter(([k]) => k === key).map(([, v]) => v);
      }

      has(name: string): boolean {
        const key = String(name);
        return this.entriesList.some(([k]) => k === key);
      }

      set(name: string, value: string): void {
        const key = String(name);
        const val = String(value);
        let replaced = false;
        const next: Array<[string, string]> = [];
        for (const [k, v] of this.entriesList) {
          if (k === key) {
            if (!replaced) {
              next.push([key, val]);
              replaced = true;
            }
          } else {
            next.push([k, v]);
          }
        }
        if (!replaced) next.push([key, val]);
        this.entriesList = next;
      }

      entries(): IterableIterator<[string, string]> {
        return this.entriesList[Symbol.iterator]();
      }

      keys(): IterableIterator<string> {
        return this.entriesList.map(([k]) => k)[Symbol.iterator]();
      }

      values(): IterableIterator<string> {
        return this.entriesList.map(([, v]) => v)[Symbol.iterator]();
      }

      forEach(callback: (value: string, key: string, parent: PolyfillURLSearchParams) => void): void {
        for (const [k, v] of this.entriesList) {
          callback(v, k, this);
        }
      }

      [Symbol.iterator](): IterableIterator<[string, string]> {
        return this.entries();
      }

      toString(): string {
        return this.entriesList
          .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
          .join("&");
      }
    }

    (globalThis as any).URLSearchParams = PolyfillURLSearchParams;
  }

  if (typeof (globalThis as any).URL === "undefined") {
    class PolyfillURL {
      protocol: string;
      hostname: string;
      port: string;
      pathname: string;
      search: string;
      hash: string;
      searchParams: any;

      constructor(input: string, base?: string) {
        let raw = String(input ?? "").trim();
        if (base && !/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(raw)) {
          const baseUrl = new PolyfillURL(base);
          if (raw.startsWith("//")) {
            raw = `${baseUrl.protocol}${raw}`;
          } else if (raw.startsWith("/")) {
            raw = `${baseUrl.origin}${raw}`;
          } else {
            const basePath = baseUrl.pathname.replace(/[^/]*$/, "");
            raw = `${baseUrl.origin}${basePath}${raw}`;
          }
        }

        const match = /^([a-zA-Z][a-zA-Z0-9+.-]*:)\/\/([^/?#]*)([^?#]*)(\?[^#]*)?(#.*)?$/.exec(raw);
        if (!match) {
          throw new TypeError(`Invalid URL: ${input}`);
        }

        this.protocol = match[1].toLowerCase();
        const authority = match[2];
        const atIdx = authority.lastIndexOf("@");
        const hostPart = atIdx >= 0 ? authority.slice(atIdx + 1) : authority;
        const colonIdx = hostPart.lastIndexOf(":");
        if (colonIdx >= 0 && !hostPart.endsWith("]")) {
          this.hostname = hostPart.slice(0, colonIdx).toLowerCase();
          this.port = hostPart.slice(colonIdx + 1);
        } else {
          this.hostname = hostPart.toLowerCase();
          this.port = "";
        }
        this.pathname = match[3] || "/";
        this.search = match[4] || "";
        this.hash = match[5] || "";
        this.searchParams = new (globalThis as any).URLSearchParams(this.search);
      }

      get host(): string {
        return this.port ? `${this.hostname}:${this.port}` : this.hostname;
      }

      get origin(): string {
        return `${this.protocol}//${this.host}`;
      }

      get href(): string {
        const sp = this.searchParams.toString();
        const searchStr = sp ? `?${sp}` : this.search;
        return `${this.origin}${this.pathname}${searchStr}${this.hash}`;
      }

      toString(): string {
        return this.href;
      }
    }

    (globalThis as any).URL = PolyfillURL;
  }
}
