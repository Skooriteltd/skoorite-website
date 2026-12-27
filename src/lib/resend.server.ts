import { company, enquiryServiceLabel, products } from "../data/content.ts";
import { sanitiseHeaderValue } from "./enquiry-guard.ts";
import type { Enquiry, EnquiryResult } from "./enquiry-schema";

export function formatEnquiryServiceLabel(need: string): string {
  return enquiryServiceLabel(need) ?? "General enquiry / Not sure yet";
}

export async function deliverEnquiry(
  data: Enquiry,
  config: { apiKey: string; from: string },
  send: typeof fetch = fetch,
): Promise<EnquiryResult> {
  const safeFrom = sanitiseHeaderValue(config.from);
  const safeReplyTo = sanitiseHeaderValue(data.email);
  const safeName = sanitiseHeaderValue(data.name);
  const safeOrganisation = sanitiseHeaderValue(data.organisation);

  // Reject any header-injection attempt (CRLF or control chars stripped means input was tainted).
  if (!safeFrom || safeFrom !== config.from.trim() || !safeReplyTo || safeReplyTo !== data.email.trim()) {
    return { status: "rejected" };
  }

  const product = products.find((item) => item.slug === data.product)?.name;
  const serviceLabel = sanitiseHeaderValue(
    data.need ? formatEnquiryServiceLabel(data.need) : (product ?? formatEnquiryServiceLabel(data.need)),
  );
  const subject = sanitiseHeaderValue(`[${serviceLabel}] New website enquiry from ${safeName}`).slice(0, 200);
  const text = [
    `Service: ${serviceLabel}`,
    `Name: ${safeName}`,
    `Organisation: ${safeOrganisation || "Not provided"}`,
    `Email: ${safeReplyTo}`,
    ...(product ? [`Product: ${product}`] : []),
    "",
    data.message,
  ].join("\n");

  // Strictly hardcoded recipient (never visitor-controlled, no cc/bcc, never sends auto-replies).
  const fixedRecipient = company.salesEmail;

  try {
    const response = await send("https://api.resend.com/emails", {
      method: "POST",
      redirect: "error",
      signal: AbortSignal.timeout(10_000),
      headers: {
        Authorization: `Bearer ${config.apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `enquiry/${data.requestId}`,
      },
      body: JSON.stringify({
        from: safeFrom,
        to: [fixedRecipient],
        reply_to: safeReplyTo,
        subject,
        text,
      }),
    });
    if (!response.ok) return { status: response.status >= 500 ? "uncertain" : "unavailable" };
    const body: unknown = await response.json();
    if (body && typeof body === "object" && "id" in body && typeof body.id === "string" && body.id) {
      return { status: "accepted" };
    }
    return { status: "uncertain" };
  } catch {
    // The provider may have accepted a request before a timeout or disconnect.
    return { status: "uncertain" };
  }
}
