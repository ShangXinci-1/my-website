import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(
    new Request("http://localhost/", { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the social practice showcase", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  const html = await response.text();
  assert.match(html, /<title>行走的坐标｜革命史迹数字化寻访<\/title>/i);
  assert.match(html, /革命史迹/);
  assert.match(html, /数字化寻访/);
  assert.match(html, /北京红色史迹数字线上展厅/);
  assert.match(html, /以脚步丈量历史/);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape|react-loading-skeleton/i);
});

test("keeps the interaction, accessibility, and image assets wired", async () => {
  const [component, css] = await Promise.all([
    readFile(new URL("../app/PracticeSite.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
  ]);
  assert.match(component, /role="tablist"/);
  assert.match(component, /aria-modal="true"/);
  assert.match(component, /Escape/);
  assert.match(component, /觉醒之路/);
  assert.match(component, /烽火之路/);
  assert.match(component, /进京之路/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(css, /@media \(max-width: 700px\)/);
  assert.doesNotMatch(css, /background-clip:\s*text|feTurbulence|repeating-linear-gradient/i);
  for (let index = 1; index <= 5; index += 1) {
    await access(new URL(`../public/images/field-0${index}.webp`, import.meta.url));
  }
});
