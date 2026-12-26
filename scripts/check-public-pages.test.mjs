import assert from "node:assert/strict";
import { test } from "node:test";
import { auditPublicPages } from "./check-public-pages.mjs";

const sitemap = `<urlset><url><loc>https://skoorite.vercel.app/</loc></url><url><loc>https://skoorite.vercel.app/about</loc></url></urlset>`;

function requestFor({ broken = false, genericOg = false } = {}) {
  return async (url) => {
    if (url.pathname.includes("not-found")) return new Response("Not found", { status: 404 });
    const canonical = broken ? "https://skoorite.vercel.app/" : `https://skoorite.vercel.app${url.pathname}`;
    const title = broken ? "Same" : `Title ${url.pathname}`;
    const html = `<title>${title}</title><meta name="description" content="Description ${url.pathname}"><meta property="og:title" content="${genericOg ? "Skoorite" : title}"><meta property="og:description" content="Description"><meta property="og:image" content="https://skoorite.vercel.app/og.jpg"><link rel="canonical" href="${canonical}"><h1>Page</h1>`;
    return new Response(html, { headers: { "content-type": "text/html; charset=utf-8" } });
  };
}

test("checks sitemap pages, canonical tags and real 404 status", async () => {
  const result = await auditPublicPages({ origin: "http://localhost:8080", sitemap, request: requestFor() });
  assert.equal(result.checked, 2);
  assert.deepEqual(result.problems, []);
});

test("reports duplicate titles and incorrect canonical URLs", async () => {
  const result = await auditPublicPages({ origin: "http://localhost:8080", sitemap, request: requestFor({ broken: true }) });
  assert.ok(result.problems.some((problem) => problem.includes("title duplicates")));
  assert.ok(result.problems.some((problem) => problem.includes("canonical does not match")));
});

test("reports generic Open Graph titles that override page metadata", async () => {
  const result = await auditPublicPages({ origin: "http://localhost:8080", sitemap, request: requestFor({ genericOg: true }) });
  assert.ok(result.problems.some((problem) => problem.includes("Open Graph title does not match")));
});

test("rejects unsafe or unexpected origins", async () => {
  await assert.rejects(auditPublicPages({ origin: "https://user:password@example.com", sitemap }));
  await assert.rejects(auditPublicPages({ origin: "http://localhost:8080", sitemap: "<urlset/>" }));
});
