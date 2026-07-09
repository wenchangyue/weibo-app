import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${pathname}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${pathname}`, {
      headers: { accept: "text/html", host: "localhost" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the application information page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /岳医生科普/);
  assert.match(html, /医学科普内容发布与微博 OAuth 授权工具/);
  assert.match(html, /用途与边界/);
  assert.match(html, /数据最小化/);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape/i);
});

test("server-renders the privacy and OAuth callback routes", async () => {
  const privacyResponse = await render("/privacy/");
  assert.equal(privacyResponse.status, 200);
  assert.match(await privacyResponse.text(), /隐私与数据处理说明/);

  const callbackResponse = await render("/oauth/callback/?code=test&state=test");
  assert.equal(callbackResponse.status, 200);
  assert.match(await callbackResponse.text(), /正在完成微博授权/);

  const revokeResponse = await render("/oauth/revoke/");
  assert.equal(revokeResponse.status, 200);
  assert.match(await revokeResponse.text(), /微博授权已撤销/);
});

test("ships final assets without the starter preview", async () => {
  const packageJson = await readFile(
    new URL("../package.json", import.meta.url),
    "utf8",
  );
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
  await assert.rejects(access(new URL("../app/_sites-preview", import.meta.url)));
  await access(new URL("../public/doctor-avatar.png", import.meta.url));
  await access(new URL("../public/favicon.png", import.meta.url));
  await access(new URL("../public/og.png", import.meta.url));
});
