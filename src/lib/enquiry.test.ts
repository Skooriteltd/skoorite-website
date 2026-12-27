import assert from "node:assert/strict";
import { test } from "node:test";
import { enquirySchema } from "./enquiry-schema.ts";
import { deliverEnquiry } from "./resend.server.ts";
import { createEnquiryGuard } from "./enquiry-guard.ts";

const valid = {
  name: "Test Visitor",
  organisation: "Example",
  email: "visitor@example.com",
  need: "business-automation",
  product: "schoolplex",
  message: "Please contact me about the product.",
  website: "",
  requestId: "c3941b8a-0399-4d2f-b075-309952d0829b",
};

test("enquiry validation rejects unsafe or invalid input", () => {
  assert.equal(enquirySchema.safeParse(valid).success, true);
  for (const changes of [
    { name: "A\nB" }, { email: "wrong" }, { product: "unknown" },
    { need: "unknown" }, { message: "x".repeat(5001) }, { requestId: "bad" },
  ]) assert.equal(enquirySchema.safeParse({ ...valid, ...changes }).success, false);
});

test("Resend request uses fixed recipient, reply-to and retry identifier", async () => {
  let sent: RequestInit | undefined;
  const send: typeof fetch = async (url, options) => {
    assert.equal(url, "https://api.resend.com/emails");
    sent = options;
    return new Response(JSON.stringify({ id: "mock-id" }), { status: 200 });
  };
  const result = await deliverEnquiry(valid, { apiKey: "test-key", from: "Skoorite <test@example.com>" }, send);
  assert.deepEqual(result, { status: "accepted" });
  const body = JSON.parse(String(sent?.body));
  assert.deepEqual(body.to, ["sales@skoorite.com"]);
  assert.equal(body.reply_to, valid.email);
  assert.match(body.text, /Product: Schoolplex/);
  assert.equal(new Headers(sent?.headers).get("Idempotency-Key"), `enquiry/${valid.requestId}`);
  assert.equal(sent?.redirect, "error");
});

test("delivery failures never report success", async () => {
  const config = { apiKey: "test-key", from: "test@example.com" };
  assert.deepEqual(await deliverEnquiry(valid, config, async () => new Response(null, { status: 400 })), { status: "unavailable" });
  assert.deepEqual(await deliverEnquiry(valid, config, async () => new Response(null, { status: 503 })), { status: "uncertain" });
  assert.deepEqual(await deliverEnquiry(valid, config, async () => { throw new Error("offline"); }), { status: "uncertain" });
  assert.deepEqual(await deliverEnquiry(valid, config, async () => new Response("{}", { status: 200 })), { status: "uncertain" });
});

test("guard rejects unknown origins, honeypots and excessive requests", () => {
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
