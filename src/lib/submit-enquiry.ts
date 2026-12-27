import { createServerFn } from "@tanstack/react-start";
import { enquirySchema } from "./enquiry-schema";

export const getContactChallenge = createServerFn({ method: "GET" }).handler(async () => {
  const { issueContactChallenge } = await import("./submit-enquiry.server");
  return issueContactChallenge();
});

export const submitEnquiry = createServerFn({ method: "POST" })
  .validator(enquirySchema)
  .handler(async ({ data }) => {
    const { processEnquiry } = await import("./submit-enquiry.server");
    return processEnquiry(data);
  });
