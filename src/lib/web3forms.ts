/**
 * Sends website form submissions to Web3Forms, which emails them to V & A Flooring.
 *
 * Web3Forms must be called from the visitor's browser: its free plan blocks server-side
 * requests. The access key is designed to be public (it only allows sending to the inbox it
 * belongs to). Restrict it to vaflooring.la in the Web3Forms dashboard to stop reuse elsewhere.
 *
 * A submission counts as sent only when Web3Forms answers with `success: true`.
 */

export const WEB3FORMS_ACCESS_KEY = "4996492f-0705-4284-a51b-ca1e710608e1";
const ENDPOINT = "https://api.web3forms.com/submit";
const TIMEOUT_MS = 15_000;

export type Web3FormsResult = "sent" | "rejected" | "network";

export async function sendToWeb3Forms(opts: {
  subject: string;
  replyTo: string;
  name: string;
  /** Label → value pairs, shown in the email in this order. */
  fields: [string, string][];
}): Promise<Web3FormsResult> {
  const body: Record<string, string> = {
    access_key: WEB3FORMS_ACCESS_KEY,
    subject: opts.subject,
    from_name: "V & A Flooring Inc website",
    replyto: opts.replyTo,
    name: opts.name,
    email: opts.replyTo,
    page: typeof window !== "undefined" ? window.location.href : "",
  };
  for (const [label, value] of opts.fields) body[label] = value;

  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    const json = (await res.json().catch(() => ({}))) as { success?: boolean };
    return res.ok && json.success === true ? "sent" : "rejected";
  } catch {
    return "network";
  }
}
