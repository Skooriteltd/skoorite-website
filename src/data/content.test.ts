import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { clientReferences, company, phoneTel, products, services, whatsappHref } from "./content.ts";

test("sitemap contains the canonical URL for every published service, product, and legal page", () => {
  const xml = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
  const urls = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g), (match) => match[1]);
  const expected = [
    "/",
    "/solutions",
    ...services.map((item) => `/solutions/${item.slug}`),
    "/products",
    ...products.map((item) => `/products/${item.slug}`),
    "/approach",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
  ].map((path) => `https://skoorite.vercel.app${path}`);
  assert.equal(new Set(urls).size, urls.length, "sitemap URLs must be unique");
  assert.deepEqual(new Set(urls), new Set(expected));
});

test("service and product slugs are unique and safe for paths", () => {
  for (const items of [services, products]) {
    const slugs = items.map((item) => item.slug);
    assert.equal(new Set(slugs).size, slugs.length);
    for (const slug of slugs) assert.match(slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  }
});

test("client references use valid HTTPS URLs", () => {
  assert.ok(clientReferences.length >= 5);
  for (const client of clientReferences) {
    const parsed = new URL(client.url);
    assert.equal(parsed.protocol, "https:");
  }
});

test("published phone and WhatsApp links use international numbers", () => {
  for (const phone of company.phones) assert.match(phoneTel(phone), /^tel:\+234[0-9]{10}$/);
  const link = new URL(whatsappHref);
  assert.equal(link.origin, "https://wa.me");
  assert.match(link.pathname, /^\/234[0-9]{10}$/);
});
