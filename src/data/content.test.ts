import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import {
  clientReferences,
  company,
  enquiryServiceLabel,
  findChildService,
  getAllChildServices,
  getChildService,
  getServiceOrChild,
  heroVisual,
  phoneTel,
  products,
  services,
  whatsappHref,
} from "./content.ts";

test("sitemap contains the canonical URL for every published service, product, and legal page", () => {
  const xml = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
  const urls = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g), (match) => match[1]);
  const expected = [
    "/",
    "/solutions",
    ...services.map((item) => `/solutions/${item.slug}`),
    ...getAllChildServices().map(({ category, child }) => `/solutions/${category.slug}/${child.slug}`),
    "/products",
    ...products.map((item) => `/products/${item.slug}`),
    "/approach",
    "/about",
    "/faq",
    "/contact",
    "/privacy",
    "/terms",
  ].map((path) => `https://www.skoorite.com${path}`);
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

test("every client reference has a local logo file in public/images/clients/", () => {
  assert.ok(clientReferences.length >= 5);
  for (const client of clientReferences) {
    assert.match(client.logo.src, /^\/images\/clients\/[a-z0-9-]+\.(webp|png|svg)$/);
    assert.ok(client.logo.width > 0 && client.logo.height > 0);
    const fileUrl = new URL(`../../public${client.logo.src}`, import.meta.url);
    assert.ok(existsSync(fileUrl), `Missing client logo: ${client.logo.src}`);
    assert.ok(readFileSync(fileUrl).byteLength > 1024, `Client logo looks empty: ${client.logo.src}`);
  }
});

test("published phone and WhatsApp links use international numbers", () => {
  for (const phone of company.phones) assert.match(phoneTel(phone), /^tel:\+234[0-9]{10}$/);
  const link = new URL(whatsappHref);
  assert.equal(link.origin, "https://wa.me");
  assert.match(link.pathname, /^\/234[0-9]{10}$/);
});

test("all hero, service, and product images exist in public/", () => {
  const assets = [heroVisual, ...services.map((s) => s.image),
    ...services.map((s) => s.cardImage),
    ...products.map((p) => p.image)];
  for (const asset of assets) {
    const fileUrl = new URL(`../../public${asset.src}`, import.meta.url);
    assert.ok(existsSync(fileUrl), `Missing image asset: ${asset.src}`);
  }
});

test("uses only 2348144676666 as the site telephone number", () => {
  assert.deepEqual(company.phones, ["+234 814 467 6666"]);
  assert.equal(company.phoneRaw, "2348144676666");
  assert.equal(phoneTel(), "tel:+2348144676666");
  assert.ok(whatsappHref.startsWith("https://wa.me/2348144676666"));
});

test("each of the six categories has four complete child services with unique slugs", () => {
  assert.equal(services.length, 6);
  const all = getAllChildServices();
  assert.equal(all.length, 24);
  for (const service of services) assert.equal(service.children.length, 4, service.slug);
  const slugs = all.map(({ child }) => child.slug);
  assert.equal(new Set(slugs).size, slugs.length, "child slugs must be globally unique");
  for (const category of services) assert.ok(!slugs.includes(category.slug), "child slug must not collide with a category");
  for (const { category, child } of all) {
    assert.match(child.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    for (const key of ["title", "shortLabel", "summary", "problem", "outcome", "idealFor", "timeline", "deliveryMode", "seoTitle", "seoDescription"] as const) {
      assert.ok(child[key].trim().length > 0, `${child.slug} missing ${key}`);
    }
    assert.ok(child.shortLabel.split(/\s+/).length <= 3, `${child.slug} shortLabel too long`);
    assert.ok(child.deliverables.length >= 3 && child.deliverables.length <= 4, `${child.slug} deliverables`);
    assert.deepEqual(getChildService(category.slug, child.slug)?.child, child);
  }
  assert.equal(new Set(all.map(({ child }) => child.seoTitle)).size, 24);
  assert.equal(new Set(all.map(({ child }) => child.seoDescription)).size, 24);
});

test("child service lookups respect the parent category", () => {
  assert.equal(getChildService("business-automation", "mobile-app-development"), undefined);
  assert.equal(findChildService("mobile-app-development")?.category.slug, "product-engineering");
  assert.equal(getServiceOrChild("product-engineering")?.kind, "category");
  assert.equal(getServiceOrChild("mobile-app-development")?.kind, "child");
  assert.equal(getServiceOrChild("unknown"), undefined);
  assert.equal(
    enquiryServiceLabel("mobile-app-development"),
    "Custom Software & Product Engineering — Mobile App Development (iOS & Android)",
  );
  assert.equal(enquiryServiceLabel("business-automation"), "Business Process Automation");
});

test("llms.txt lists every child service with its URL", () => {
  const txt = readFileSync(new URL("../../public/llms.txt", import.meta.url), "utf8");
  for (const { category, child } of getAllChildServices()) {
    assert.ok(txt.includes(`https://www.skoorite.com/solutions/${category.slug}/${child.slug}`), child.slug);
  }
});

test("connect-expert portrait exists and booking URL points to Cal.com", () => {
  const portrait = new URL("../../public/images/connect-expert.webp", import.meta.url);
  assert.ok(existsSync(portrait), "Missing image asset: /images/connect-expert.webp");
  assert.ok(readFileSync(portrait).byteLength > 1024, "connect-expert.webp looks empty");
  assert.equal(company.bookingUrl, "https://cal.com/skoorite/30min");
  const txt = readFileSync(new URL("../../public/llms.txt", import.meta.url), "utf8");
  assert.ok(txt.includes("https://cal.com/skoorite/30min"), "llms.txt should mention the booking URL");
});
