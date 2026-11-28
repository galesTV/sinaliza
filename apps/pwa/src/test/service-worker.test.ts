import { readFileSync } from "node:fs";
import path from "node:path";
import vm from "node:vm";

import { describe, expect, it } from "vitest";

type HeaderEntries = Record<string, string>;

type SwRequest = {
  method: string;
  mode: string;
  url: string;
  headers: Headers;
};

type FetchHandler = (input: string) => Promise<Response>;

function makeResponse(body: string, init: { status?: number; headers?: HeaderEntries; type?: string } = {}) {
  const response = new Response(body, {
    status: init.status ?? 200,
    headers: init.headers,
  });
  Object.defineProperty(response, "type", { value: init.type ?? "basic" });
  return response;
}

class MockCache {
  readonly entries = new Map<string, Response>();

  constructor(private readonly fetcher: FetchHandler) {}

  private key(input: string | Request) {
    return typeof input === "string" ? new URL(input, "https://sinaliza.test").href : input.url;
  }

  async add(input: string | Request) {
    const url = this.key(input);
    const response = await this.fetcher(url);
    if (!response.ok) throw new Error(`failed to precache ${url}`);
    this.entries.set(url, response.clone());
  }

  async addAll(inputs: Array<string | Request>) {
    await Promise.all(inputs.map((input) => this.add(input)));
  }

  async put(input: string | Request, response: Response) {
    this.entries.set(this.key(input), response.clone());
  }

  async match(input: string | Request, options: { ignoreSearch?: boolean } = {}) {
    const url = new URL(this.key(input));
    if (options.ignoreSearch) url.search = "";
    for (const [key, response] of this.entries) {
      const candidate = new URL(key);
      if (options.ignoreSearch) candidate.search = "";
      if (candidate.href === url.href) return response.clone();
    }
    return undefined;
  }

  async keys() {
    return [...this.entries.keys()].map((url) => ({ url }));
  }

  async delete(input: string | Request) {
    return this.entries.delete(this.key(input));
  }
}

class MockCaches {
  readonly stores = new Map<string, MockCache>();

  constructor(private readonly fetcher: FetchHandler) {}

  async open(name: string) {
    let cache = this.stores.get(name);
    if (!cache) {
      cache = new MockCache(this.fetcher);
      this.stores.set(name, cache);
    }
    return cache;
  }

  async keys() {
    return [...this.stores.keys()];
  }

  async delete(name: string) {
    return this.stores.delete(name);
  }

  async match(input: string | Request) {
    for (const cache of this.stores.values()) {
      const match = await cache.match(input);
      if (match) return match;
    }
    return undefined;
  }

  allEntries() {
    return [...this.stores.entries()].flatMap(([cacheName, cache]) =>
      [...cache.entries.keys()].map((url) => ({ cacheName, url })),
    );
  }
}

function request(url: string, options: { mode?: string; method?: string; headers?: HeaderEntries } = {}): SwRequest {
  return {
    method: options.method ?? "GET",
    mode: options.mode ?? "same-origin",
    url: new URL(url, "https://sinaliza.test").href,
    headers: new Headers(options.headers),
  };
}

async function loadWorker(fetcher: FetchHandler) {
  const listeners = new Map<string, (event: never) => void>();
  const caches = new MockCaches(fetcher);
  const sandbox = {
    self: {
      location: new URL("https://sinaliza.test/"),
      addEventListener(type: string, listener: (event: never) => void) {
        listeners.set(type, listener);
      },
    },
    caches,
    fetch: fetcher,
    Response,
    URL,
    console,
  };
  const source = readFileSync(path.join(process.cwd(), "public/sw.js"), "utf8");
  vm.runInNewContext(source, sandbox, { filename: "public/sw.js" });

  async function settle(promise: Promise<unknown>) {
    await promise;
    await new Promise((resolve) => setTimeout(resolve, 0));
  }

  return {
    caches,
    async install() {
      const waits: Array<Promise<unknown>> = [];
      listeners.get("install")?.({ waitUntil: (promise: Promise<unknown>) => waits.push(promise) } as never);
      await settle(Promise.all(waits));
    },
    async activate() {
      const waits: Array<Promise<unknown>> = [];
      listeners.get("activate")?.({ waitUntil: (promise: Promise<unknown>) => waits.push(promise) } as never);
      await settle(Promise.all(waits));
    },
    async fetch(req: SwRequest) {
      let responsePromise: Promise<Response> | undefined;
      const waits: Array<Promise<unknown>> = [];
      listeners.get("fetch")?.({
        request: req,
        respondWith(promise: Promise<Response>) {
          responsePromise = promise;
        },
        waitUntil(promise: Promise<unknown>) {
          waits.push(promise);
        },
      } as never);
      await settle(Promise.all(waits));
      return responsePromise ? await responsePromise : undefined;
    },
  };
}

const defaultAssetFetch: FetchHandler = async (url) =>
  makeResponse(`asset:${url}`, {
    headers: { "content-type": url.endsWith(".html") ? "text/html; charset=utf-8" : "image/svg+xml" },
  });

describe("service worker offline contract", () => {
  it("installs v5 critical and brand caches without precaching navigation documents", async () => {
    const worker = await loadWorker(defaultAssetFetch);
    await worker.install();

    expect(await worker.caches.keys()).toEqual(expect.arrayContaining(["sinaliza-critical-v5", "sinaliza-brand-v5"]));
    expect(await worker.caches.keys()).not.toContain("sinaliza-pages-v5");
    const entries = worker.caches.allEntries();
    expect(entries.some((entry) => entry.url === "https://sinaliza.test/trilhas")).toBe(false);
    expect(entries.some((entry) => entry.url === "https://sinaliza.test/offline.html")).toBe(true);
  });

  it("passes online navigation responses through without storing HTML", async () => {
    const worker = await loadWorker(async () =>
      makeResponse("<html>online</html>", { headers: { "content-type": "text/html; charset=utf-8" } }),
    );

    const response = await worker.fetch(request("https://sinaliza.test/trilhas", { mode: "navigate" }));

    expect(response?.status).toBe(200);
    expect(await response?.text()).toBe("<html>online</html>");
    expect(worker.caches.allEntries()).toEqual([]);
  });

  it("returns the offline fallback only when navigation network access fails", async () => {
    const worker = await loadWorker(async () => {
      throw new TypeError("network offline");
    });
    const critical = await worker.caches.open("sinaliza-critical-v5");
    await critical.put(
      "/offline.html",
      makeResponse("<html>offline fallback</html>", { headers: { "content-type": "text/html; charset=utf-8" } }),
    );

    const response = await worker.fetch(request("https://sinaliza.test/trilhas", { mode: "navigate" }));

    expect(response?.status).toBe(200);
    expect(await response?.text()).toBe("<html>offline fallback</html>");
    expect(await worker.caches.keys()).not.toContain("sinaliza-pages-v5");
  });

  it("preserves legitimate HTTP error responses instead of converting them to offline pages", async () => {
    const worker = await loadWorker(async () =>
      makeResponse("not found", { status: 404, headers: { "content-type": "text/html; charset=utf-8" } }),
    );

    const response = await worker.fetch(request("https://sinaliza.test/inexistente", { mode: "navigate" }));

    expect(response?.status).toBe(404);
    expect(await response?.text()).toBe("not found");
  });

  it("does not intercept authenticated or RSC/prefetch requests", async () => {
    const worker = await loadWorker(defaultAssetFetch);

    expect(await worker.fetch(request("https://sinaliza.test/login", { mode: "navigate" }))).toBeUndefined();
    expect(await worker.fetch(request("https://sinaliza.test/conta", { mode: "navigate" }))).toBeUndefined();
    expect(
      await worker.fetch(
        request("https://sinaliza.test/trilhas?_rsc=1", { headers: { rsc: "1" }, mode: "same-origin" }),
      ),
    ).toBeUndefined();
    expect(
      await worker.fetch(
        request("https://sinaliza.test/trilhas", { headers: { "next-router-prefetch": "1" }, mode: "same-origin" }),
      ),
    ).toBeUndefined();
  });

  it("activation removes obsolete Sinaliza caches and preserves unrelated application caches", async () => {
    const worker = await loadWorker(defaultAssetFetch);
    for (const name of [
      "sinaliza-pages-v4",
      "sinaliza-critical-v4",
      "sinaliza-static-v4",
      "sinaliza-external-v3",
      "other-app-pages-v1",
      "sinaliza-critical-v5",
    ]) {
      await worker.caches.open(name);
    }

    await worker.activate();
    const names = await worker.caches.keys();

    expect(names).not.toEqual(expect.arrayContaining(["sinaliza-pages-v4", "sinaliza-critical-v4", "sinaliza-static-v4", "sinaliza-external-v3"]));
    expect(names).toContain("other-app-pages-v1");
    expect(names).toContain("sinaliza-critical-v5");
  });

  it("does not cache private, no-store, or HTML responses through generic resource strategies", async () => {
    const responses: HeaderEntries[] = [
      { "content-type": "image/svg+xml", "cache-control": "private, max-age=60" },
      { "content-type": "image/svg+xml", "cache-control": "no-store" },
      { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=60" },
    ];
    let index = 0;
    const worker = await loadWorker(async () => makeResponse("resource", { headers: responses[index++] ?? responses[0] }));

    for (const url of ["https://sinaliza.test/brand/private.svg", "https://sinaliza.test/brand/no-store.svg", "https://sinaliza.test/brand/document.html"]) {
      const response = await worker.fetch(request(url));
      expect(response?.status).toBe(200);
    }

    expect(worker.caches.allEntries()).toEqual([]);
  });

  it("preserves cache-first behavior for versioned Next static assets", async () => {
    const worker = await loadWorker(async () =>
      makeResponse("console.log('asset')", { headers: { "content-type": "application/javascript" } }),
    );

    const response = await worker.fetch(request("https://sinaliza.test/_next/static/chunks/app.js"));

    expect(response?.status).toBe(200);
    expect(worker.caches.allEntries()).toEqual([
      { cacheName: "sinaliza-static-v5", url: "https://sinaliza.test/_next/static/chunks/app.js" },
    ]);
  });
});
