/**
 * Tramo FormSubmit Email Dispatch Service
 * Destination configured via environment variable: VITE_FORMSUBMIT_ENDPOINT
 * Default: support@tramo.in
 */

export const ACTIVE_ENDPOINT = import.meta.env.VITE_FORMSUBMIT_ENDPOINT || "support@tramo.in";

/**
 * Sends Enterprise Contact Inquiry to support@tramo.in
 */
export async function sendContactInquiry(formData) {
  const payload = {
    _subject: `[Tramo Contact Inquiry] ${formData.firstName} ${formData.lastName} - ${formData.companyName || 'Individual'}`,
    _template: "table",
    _captcha: "false",
    _replyto: formData.email,
    "First Name": formData.firstName,
    "Last Name": formData.lastName,
    "Company / Organization": formData.companyName || "Not Provided",
    "Official Email": formData.email,
    "Mobile Number": formData.mobile,
    "Country": formData.country,
    "Current Ecosystem Role": formData.ecosystemRole,
    "Primary Purpose": formData.inquiryType,
    "Scope & Requirements": formData.message,
    "Submitted At": new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }) + " IST"
  };

  const response = await fetch(`https://formsubmit.co/ajax/${ACTIVE_ENDPOINT}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json"
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new Error(`Failed to submit form (${response.status})`);
  }

  const data = await response.json();
  if (data.success === "false" || data.success === false) {
    throw new Error(data.message || "Form submission was not successful");
  }

  return data;
}

/**
 * Sends Corporate Gifting Rate Card Request to support@tramo.in
 */
export async function sendGiftingRateCardRequest(formData) {
  const payload = {
    _subject: `[Tramo Gifting Rate Card Request] ${formData.companyName} (${formData.occasion})`,
    _template: "table",
    _captcha: "false",
    _replyto: formData.workEmail,
    "Company / Organization Name": formData.companyName,
    "Corporate Work Email": formData.workEmail,
    "Contact Phone Number": `+91 ${formData.phone}`,
    "Programme / Occasion": formData.occasion,
    "Target Headcount": formData.headcount,
    "Preferred Brands / Notes": formData.brands || "Not specified",
    "Submitted At": new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }) + " IST"
  };

  const response = await fetch(`https://formsubmit.co/ajax/${ACTIVE_ENDPOINT}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json"
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new Error(`Failed to submit form (${response.status})`);
  }

  const data = await response.json();
  if (data.success === "false" || data.success === false) {
    throw new Error(data.message || "Form submission was not successful");
  }

  return data;
}
