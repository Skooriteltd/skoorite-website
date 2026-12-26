#!/usr/bin/env node
import { readFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";

const CANONICAL_ORIGIN = (process.env.SITE_URL || "https://skoorite.vercel.app").trim().replace(/\/+$/, "");

function attribute(tag, name) {
  return tag.match(new RegExp(`\\b${name}\\s*=\\s*["']([^"']*)["']`, "i"))?.[1] ?? "";
}

function metaContent(html, name) {
  const tags = html.match(/<meta\b[^>]*>/gi) ?? [];
  return tags.find((tag) => attribute(tag, "name").toLowerCase() === name)?.match(/\bcontent\s*=\s*["']([^"']*)["']/i)?.[1] ?? "";
}

function propertyContent(html, name) {
  const tags = html.match(/<meta\b[^>]*>/gi) ?? [];
  const tag = tags.find((item) => attribute(item, "property").toLowerCase() === name);
  return tag ? attribute(tag, "content") : "";
}

function canonical(html) {
  const tags = html.match(/<link\b[^>]*>/gi) ?? [];
  const tag = tags.find((item) => attribute(item, "rel").toLowerCase().split(/\s+/).includes("canonical"));
  return tag ? attribute(tag, "href") : "";
}

export async function auditPublicPages({ origin, sitemap, request = fetch }) {
  const target = new URL(origin);
  if (!/^https?:$/.test(target.protocol) || target.username || target.password || target.pathname !== "/" || target.search || target.hash) {
    throw new Error("Use an HTTP(S) origin without credentials, path, query or fragment.");
  }
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]));
  if (!urls.length || urls.some((url) => url.origin !== CANONICAL_ORIGIN)) {
    throw new Error("Sitemap is empty or contains an unexpected canonical origin.");
  }
  const problems = [];
  const titles = new Map();
  const descriptions = new Map();
  for (const url of urls) {
    const path = url.pathname;
    try {
      const response = await request(new URL(`${path}${url.search}`, target), {
        redirect: "manual", signal: AbortSignal.timeout(15000),
      });
      if (response.status !== 200) {
        problems.push(`${path}: expected 200, got ${response.status}`);
        continue;
      }
      if (!response.headers.get("content-type")?.toLowerCase().includes("text/html")) {
        problems.push(`${path}: response is not HTML`);
        continue;
      }
      const html = await response.text();
      const title = html.match(/<title\b[^>]*>([^<]+)<\/title>/i)?.[1]?.trim() ?? "";
      const description = metaContent(html, "description").trim();
      const h1Count = (html.match(/<h1(?:\s|>)/gi) ?? []).length;
      if (!title) problems.push(`${path}: missing title`);
      else if (titles.has(title)) problems.push(`${path}: title duplicates ${titles.get(title)}`);
      else titles.set(title, path);
      if (!description) problems.push(`${path}: missing description`);
      else if (descriptions.has(description)) problems.push(`${path}: description duplicates ${descriptions.get(description)}`);
      else descriptions.set(description, path);
      if (canonical(html) !== url.href) problems.push(`${path}: canonical does not match sitemap`);
      if (propertyContent(html, "og:title").trim() !== title) problems.push(`${path}: Open Graph title does not match page title`);
      if (!propertyContent(html, "og:description").trim()) problems.push(`${path}: missing Open Graph description`);
      if (!/^https:\/\//i.test(propertyContent(html, "og:image"))) problems.push(`${path}: Open Graph image must be an absolute HTTPS URL`);
      if (/grok-app-builder\/extensions\.js|\/__grok\/manifest\.(?:webmanifest|json)|\/__grok\/icon-180\.png/i.test(html)) {
        problems.push(`${path}: unexpected preview branding or install assets`);
      }
      if (h1Count !== 1) problems.push(`${path}: expected one H1, found ${h1Count}`);
      if (/\bnoindex\b/i.test(metaContent(html, "robots")) || /\bnoindex\b/i.test(response.headers.get("x-robots-tag") ?? "")) {
        problems.push(`${path}: page is marked noindex`);
      }
    } catch {
      problems.push(`${path}: request failed or timed out`);
    }
  }
  try {
    const response = await request(new URL("/__skoorite-launch-check-not-found__", target), {
      redirect: "manual", signal: AbortSignal.timeout(15000),
    });
    if (response.status !== 404) problems.push(`unknown route: expected 404, got ${response.status}`);
  } catch {
    problems.push("unknown route: request failed or timed out");
  }
  return { checked: urls.length, problems };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    if (!process.argv[2] || process.argv.length !== 3) throw new Error("Usage: node scripts/check-public-pages.mjs <origin>");
    const sitemap = await readFile(new URL("../public/sitemap.xml", import.meta.url), "utf8");
    const result = await auditPublicPages({ origin: process.argv[2], sitemap });
    console.log(JSON.stringify(result, null, 2));
    if (result.problems.length) process.exitCode = 1;
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
