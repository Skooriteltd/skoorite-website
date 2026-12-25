import { company, getService, products } from "../data/content.ts";
import type { Enquiry, EnquiryResult } from "./enquiry-schema";

export async function deliverEnquiry(
  data: Enquiry,
  config: { apiKey: string; from: string },
  send: typeof fetch = fetch,
): Promise<EnquiryResult> {
  const need = getService(data.need)?.title ?? "Not sure yet";
  const product = products.find((item) => item.slug === data.product)?.name;
  const text = [
    `Name: ${data.name}`,
    `Organisation: ${data.organisation || "Not provided"}`,
    `Email: ${data.email}`,
    `Area of interest: ${need}`,
    ...(product ? [`Product: ${product}`] : []),
    "",
    data.message,
  ].join("\n");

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
        from: config.from,
        to: [company.salesEmail],
        reply_to: data.email,
        subject: "New website enquiry",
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
