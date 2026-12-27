import assert from "node:assert/strict";
import { test } from "node:test";
import { solvePow, verifyPow } from "./contact-pow.ts";
import { enquirySchema } from "./enquiry-schema.ts";
import { deliverEnquiry } from "./resend.server.ts";
import {
  countMessageLinks,
  createContactShield,
  createEnquiryGuard,
  extractClientIp,
  isAllowedRequestOrigin,
  isSpamMessage,
  issueChallengeToken,
  resolveChallengeSecret,
  sanitiseHeaderValue,
  verifyChallengeToken,
} from "./enquiry-guard.ts";

const TEST_SECRET = "test-contact-shield-secret-32-chars";

const valid = {
  name: "Test Visitor",
  organisation: "Example",
  email: "visitor@example.com",
  need: "business-automation",
  product: "schoolplex",
  message: "Please contact me about the product.",
  website: "",
  companyUrl: "",
  requestId: "c3941b8a-0399-4d2f-b075-309952d0829b",
  challengeToken: "eyJpYXQiOjE3MDAwMDAwMDB9.signature-placeholder",
  powSolution: "1a",
  turnstileToken: "",
};

async function makeValidShieldInput(overrides: Partial<Parameters<ReturnType<typeof createContactShield>["evaluate"]>[0]> = {}) {
  const issuedAt = 1_700_000_000_000;
  const challenge = issueChallengeToken({ secret: TEST_SECRET, now: issuedAt, difficulty: 10 });
  const powSolution = await solvePow(challenge.nonce, challenge.difficulty);
  return {
    origin: "https://www.skoorite.com",
    referer: "https://www.skoorite.com/contact",
    secFetchSite: "same-origin",
    ip: "198.51.100.10",
    email: "ada@company.ng",
    message: "We want to automate invoice approvals across our Lagos and Abuja branches.",
    website: "",
    companyUrl: "",
    challengeToken: challenge.token,
    powSolution,
    secret: TEST_SECRET,
    production: true,
    now: issuedAt + 5_000,
    ...overrides,
  };
}

test("enquiry validation rejects unsafe or invalid input", () => {
  assert.equal(enquirySchema.safeParse(valid).success, true);
  for (const changes of [
    { name: "A\nB" },
    { email: "wrong" },
    { email: "a@b.com\r\nBcc: victim@example.com" },
    { product: "unknown" },
    { need: "unknown" },
    { message: "x".repeat(5001) },
    { requestId: "bad" },
    { challengeToken: "short" },
    { powSolution: "" },
  ]) {
    assert.equal(enquirySchema.safeParse({ ...valid, ...changes }).success, false);
  }
});

test("Resend request uses fixed recipient, reply-to, retry identifier, and never sends to visitor", async () => {
  let calls = 0;
  let sent: RequestInit | undefined;
  const send: typeof fetch = async (url, options) => {
    calls += 1;
    assert.equal(url, "https://api.resend.com/emails");
    sent = options;
    return new Response(JSON.stringify({ id: "mock-id" }), { status: 200 });
  };
  const result = await deliverEnquiry(valid, { apiKey: "test-key", from: "Skoorite <test@example.com>" }, send);
  assert.deepEqual(result, { status: "accepted" });
  assert.equal(calls, 1);
  const body = JSON.parse(String(sent?.body));
  assert.deepEqual(body.to, ["sales@skoorite.com"]);
  assert.equal(body.cc, undefined);
  assert.equal(body.bcc, undefined);
  assert.equal(body.reply_to, valid.email);
  assert.match(body.text, /Product: Schoolplex/);
  assert.equal(new Headers(sent?.headers).get("Idempotency-Key"), `enquiry/${valid.requestId}`);
  assert.equal(sent?.redirect, "error");
});

test("CRLF header injection in email or from is rejected before calling Resend", async () => {
  let called = false;
  const send: typeof fetch = async () => {
    called = true;
    return new Response(JSON.stringify({ id: "mock-id" }), { status: 200 });
  };
  const tainted = { ...valid, email: "attacker@example.com\r\nBcc: victim@example.com" };
  const res1 = await deliverEnquiry(tainted, { apiKey: "test-key", from: "Skoorite <hello@skoorite.com>" }, send);
  assert.deepEqual(res1, { status: "rejected" });
  assert.equal(called, false);

  const res2 = await deliverEnquiry(valid, { apiKey: "test-key", from: "Skoorite <hello@skoorite.com>\r\nBcc: x@y.com" }, send);
  assert.deepEqual(res2, { status: "rejected" });
  assert.equal(called, false);

  assert.equal(sanitiseHeaderValue("Alice\r\nBcc: evil@test.com\x00"), "AliceBcc: evil@test.com");
});

test("delivery failures never report success", async () => {
  const config = { apiKey: "test-key", from: "test@example.com" };
  assert.deepEqual(await deliverEnquiry(valid, config, async () => new Response(null, { status: 400 })), { status: "unavailable" });
  assert.deepEqual(await deliverEnquiry(valid, config, async () => new Response(null, { status: 503 })), { status: "uncertain" });
  assert.deepEqual(await deliverEnquiry(valid, config, async () => { throw new Error("offline"); }), { status: "uncertain" });
  assert.deepEqual(await deliverEnquiry(valid, config, async () => new Response("{}", { status: 200 })), { status: "uncertain" });
});

test("legacy guard rejects unknown origins, honeypots and excessive requests", () => {
  const guard = createEnquiryGuard();
  assert.equal(guard("https://other.example", "", 100_000, true), false);
  assert.equal(guard("https://www.skoorite.com", "spam", 100_000, true), false);
  assert.equal(guard("http://localhost:8080", "", 100_000, true), false);
  for (let i = 0; i < 20; i++) assert.equal(guard("https://skoorite.com", "", 100_000, true), true);
  assert.equal(guard("https://skoorite.com", "", 100_000, true), false);
  assert.equal(guard("https://skoorite.com", "", 160_000, true), true);
  assert.equal(createEnquiryGuard()("http://localhost:8080", "", 100_000, false), true);
  assert.equal(createEnquiryGuard()("https://stage.example.com", "", 100_000, true, "https://stage.example.com"), true);
  assert.equal(createEnquiryGuard()("http://stage.example.com", "", 100_000, true, "http://stage.example.com"), false);
  assert.equal(createEnquiryGuard()("https://stage.example.com/path", "", 100_000, true, "https://stage.example.com/path"), false);
});

test("contact shield accepts valid signed token + PoW + dwell time", async () => {
  const shield = createContactShield();
  const input = await makeValidShieldInput();
  const decision = await shield.evaluate(input);
  assert.deepEqual(decision, { ok: true });
});

test("contact shield rejects too-fast submissions (< 3s dwell time)", async () => {
  const shield = createContactShield();
  const issuedAt = 1_700_000_000_000;
  const input = await makeValidShieldInput({ now: issuedAt + 1_500 });
  const decision = await shield.evaluate(input);
  assert.deepEqual(decision, { ok: false, status: "rejected", reason: "too_fast" });
});

test("contact shield rejects expired, tampered, or bad-PoW tokens", async () => {
  const shield = createContactShield();
  const issuedAt = 1_700_000_000_000;

  // Expired (> 2 hours)
  const expired = await makeValidShieldInput({ now: issuedAt + 3 * 60 * 60 * 1_000 });
  assert.deepEqual(await shield.evaluate(expired), { ok: false, status: "rejected", reason: "token_expired" });

  // Tampered signature
  const tampered = await makeValidShieldInput();
  tampered.challengeToken = `${tampered.challengeToken.slice(0, -4)}AAAA`;
  assert.deepEqual(await shield.evaluate(tampered), { ok: false, status: "rejected", reason: "token_invalid" });

  // Wrong PoW solution
  const badPow = await makeValidShieldInput({ powSolution: "definitely-wrong-solution" });
  assert.deepEqual(await shield.evaluate(badPow), { ok: false, status: "rejected", reason: "pow_invalid" });
});

test("contact shield rejects replayed nonces", async () => {
  const shield = createContactShield();
  const input = await makeValidShieldInput();
  assert.deepEqual(await shield.evaluate(input), { ok: true });
  // Reusing the same token/nonce even with different email/message must fail
  const replay = { ...input, email: "other@company.ng", message: "Completely different second message." };
  assert.deepEqual(await shield.evaluate(replay), { ok: false, status: "rejected", reason: "nonce_replayed" });
});

test("contact shield rejects either honeypot field without allowing delivery", async () => {
  const shield = createContactShield();
  const bot1 = await makeValidShieldInput({ website: "https://spam.example" });
  assert.deepEqual(await shield.evaluate(bot1), { ok: false, status: "rejected", reason: "honeypot" });

  const bot2 = await makeValidShieldInput({ companyUrl: "https://spam2.example" });
  assert.deepEqual(await shield.evaluate(bot2), { ok: false, status: "rejected", reason: "honeypot" });
});

test("contact shield rejects link-stuffed spam messages while allowing normal enquiries", async () => {
  assert.equal(countMessageLinks("Reach me at ada@company.ng to discuss our ERP."), 0);
  assert.equal(countMessageLinks("Our site is https://company.ng and docs are at https://docs.company.ng"), 2);
  assert.equal(isSpamMessage("Our site is https://company.ng and docs are at https://docs.company.ng"), false);
  assert.equal(
    isSpamMessage("Buy cheap SEO at https://a.com https://b.com and promo.xyz today!"),
    true,
  );

  const shield = createContactShield();
  const spam = await makeValidShieldInput({
    message: "Check out https://spam1.com https://spam2.net and www.spam3.org for free backlinks",
  });
  assert.deepEqual(await shield.evaluate(spam), { ok: false, status: "rejected", reason: "spam_links" });
});

test("contact shield rejects cross-origin and cross-site POST requests", async () => {
  const shield = createContactShield();
  const crossOrigin = await makeValidShieldInput({ origin: "https://evil.example" });
  assert.deepEqual(await shield.evaluate(crossOrigin), { ok: false, status: "rejected", reason: "origin" });

  const crossSite = await makeValidShieldInput({ secFetchSite: "cross-site" });
  assert.deepEqual(await shield.evaluate(crossSite), { ok: false, status: "rejected", reason: "origin" });

  assert.equal(
    isAllowedRequestOrigin({
      origin: "https://skoorite-git-preview.vercel.app",
      secFetchSite: "same-origin",
      production: true,
      vercelUrl: "skoorite-git-preview.vercel.app",
    }),
    true,
  );
});

test("contact shield enforces per-IP, per-email, and duplicate-content rate limits", async () => {
  const shield = createContactShield();

  // Duplicate content from same email is blocked
  const first = await makeValidShieldInput({ ip: "203.0.113.1", email: "user1@example.com", message: "Duplicate body text here." });
  assert.deepEqual(await shield.evaluate(first), { ok: true });
  const dup = await makeValidShieldInput({ ip: "203.0.113.2", email: "USER1@example.com", message: "  duplicate   body text here. " });
  assert.deepEqual(await shield.evaluate(dup), { ok: false, status: "rate_limited", reason: "duplicate_content" });

  // Per-email limit (max 2 per 30 min)
  const second = await makeValidShieldInput({ ip: "203.0.113.2", email: "user1@example.com", message: "Second distinct enquiry." });
  assert.deepEqual(await shield.evaluate(second), { ok: true });
  const thirdEmail = await makeValidShieldInput({ ip: "203.0.113.3", email: "user1@example.com", message: "Third distinct enquiry." });
  assert.deepEqual(await shield.evaluate(thirdEmail), { ok: false, status: "rate_limited", reason: "rate_limited" });

  // Per-IP limit (max 3 per 15 min)
  const ip = "203.0.113.99";
  for (let i = 1; i <= 3; i += 1) {
    const req = await makeValidShieldInput({ ip, email: `person${i}@example.com`, message: `Unique enquiry number ${i}.` });
    assert.deepEqual(await shield.evaluate(req), { ok: true });
  }
  const fourthIp = await makeValidShieldInput({ ip, email: "person4@example.com", message: "Fourth enquiry from same IP." });
  assert.deepEqual(await shield.evaluate(fourthIp), { ok: false, status: "rate_limited", reason: "rate_limited" });
});

test("optional Turnstile verification runs only when secret key is configured", async () => {
  const shield = createContactShield();
  const missingToken = await makeValidShieldInput({
    turnstileSecretKey: "cf-secret",
    turnstileToken: "",
  });
  assert.deepEqual(await shield.evaluate(missingToken), { ok: false, status: "rejected", reason: "turnstile_failed" });

  const validTurnstile = await makeValidShieldInput({
    turnstileSecretKey: "cf-secret",
    turnstileToken: "cf-response-token",
    fetchImpl: async () => new Response(JSON.stringify({ success: true }), { status: 200 }),
  });
  assert.deepEqual(await shield.evaluate(validTurnstile), { ok: true });
});

test("PoW solver, secret resolver, and IP extractor work reliably", async () => {
  const challenge = issueChallengeToken({ secret: TEST_SECRET, now: 1_700_000_000_000, difficulty: 10 });
  const verified = verifyChallengeToken(challenge.token, { secret: TEST_SECRET, now: 1_700_000_005_000 });
  assert.equal(verified.ok, true);

  const solution = await solvePow(challenge.nonce, 10);
  assert.equal(await verifyPow(challenge.nonce, solution, 10), true);
  assert.equal(await verifyPow(challenge.nonce, "wrong", 10), false);

  assert.equal(resolveChallengeSecret({ CONTACT_FORM_SECRET: "dedicated" }), "dedicated");
  assert.equal(
    resolveChallengeSecret({ RESEND_API_KEY: "re_123" }),
    resolveChallengeSecret({ RESEND_API_KEY: "re_123" }),
  );
  assert.equal(
    extractClientIp(new Headers({ "x-forwarded-for": "198.51.100.42, 10.0.0.1" })),
    "198.51.100.42",
  );
});

test("child-service enquiries are accepted and labelled with their category", async () => {
  const childEnquiry = { ...valid, need: "mobile-app-development" };
  assert.equal(enquirySchema.safeParse(childEnquiry).success, true);
  assert.equal(enquirySchema.safeParse({ ...valid, need: "workflow-approval-automation" }).success, true);
  let sent: RequestInit | undefined;
  const send: typeof fetch = async (_url, options) => {
    sent = options;
    return new Response(JSON.stringify({ id: "mock-id" }), { status: 200 });
  };
  await deliverEnquiry(childEnquiry, { apiKey: "test-key", from: "Skoorite <test@example.com>" }, send);
  const body = JSON.parse(String(sent?.body));
  const label = "Custom Software & Product Engineering — Mobile App Development (iOS & Android)";
  assert.equal(body.subject, `[${label}] New website enquiry from ${valid.name}`);
  assert.ok(body.text.startsWith(`Service: ${label}`));
});

test("product-only enquiries without a service are accepted and labelled with the product", async () => {
  const productOnly = { ...valid, need: "", product: "schoolplex" };
  assert.equal(enquirySchema.safeParse(productOnly).success, true);
  let sent: RequestInit | undefined;
  const send: typeof fetch = async (_url, options) => {
    sent = options;
    return new Response(JSON.stringify({ id: "mock-id" }), { status: 200 });
  };
  await deliverEnquiry(productOnly, { apiKey: "test-key", from: "Skoorite <test@example.com>" }, send);
  const body = JSON.parse(String(sent?.body));
  assert.equal(body.subject, `[Schoolplex] New website enquiry from ${valid.name}`);
  assert.match(body.text, /Product: Schoolplex/);
});
