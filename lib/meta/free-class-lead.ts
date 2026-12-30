import { createCipheriv, createDecipheriv, createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { META_PIXEL_ID, META_PIXEL_ORIGIN } from "@/content/meta-pixel";
import { reviewedMetaDisclosure } from "@/content/meta-privacy-review";

export const FORM_ID = "13EGIL807LHCmUXyElbmUs0j7V6YJqjdL2JfEYcHi6Nc";
export const FORM_PUBLIC = "https://docs.google.com/forms/d/e/1FAIpQLSf4oi2MOA6hOMq2h4jW2_gqMBhhdsNXtF5dlL6UnrBfDdpFIg/viewform";
export const CLASS_PATH = "/book-writing/free-class";
export const CODE_ENTRY = "entry.1507652360";
const lifetime = 2 * 60 * 60 * 1000;
const clickPattern = /^[A-Za-z0-9_-]{20,512}$/;
const tokenPattern = /^TGB1\.[A-Za-z0-9_-]{16}\.[A-Za-z0-9_-]{32,3000}\.[A-Za-z0-9_-]{22}$/;
type Settings = { key: Buffer; secret: string; accessToken: string; version: string; graph: string };

export function leadSettings(env: Record<string,string | undefined> = process.env): Settings | null {
  if (!reviewedMetaDisclosure(env) || env.META_FREE_CLASS_LEAD_REVIEWED !== "true") return null;
  const key = env.META_FREE_CLASS_LEAD_TOKEN_KEY || "";
  const secret = env.META_FREE_CLASS_LEAD_WEBHOOK_SECRET || "";
  const accessToken = env.META_CAPI_ACCESS_TOKEN || "";
  const version = env.META_FREE_CLASS_LEAD_FORM_VERSION || "";
  const graph = env.META_CAPI_GRAPH_VERSION || "";
  if (!/^[A-Za-z0-9_-]{43}$/.test(key) || !/^[A-Za-z0-9_-]{43,128}$/.test(secret) ||
      !/^[A-Za-z0-9_-]{30,2048}$/.test(accessToken) || !/^[0-9]{4}-[0-9]{2}-[0-9]{2}-[A-Za-z0-9_-]{1,16}$/.test(version) ||
      !/^v[0-9]{2}\.0$/.test(graph)) return null;
  return {key:Buffer.from(key,"base64url"),secret,accessToken,version,graph};
}

export function issueCode(clickId: unknown, userAgent: string | null, settings: Settings, now = Date.now()): string | null {
  if (typeof clickId !== "string" || !clickPattern.test(clickId) ||
    !userAgent || userAgent.length > 512 || /[^\x20-\x7E]/.test(userAgent)) return null;
  const iv = randomBytes(12);
  // Only the ad click ID and actual browser UA; no URL, form value, name, email, phone, IP or hashed PII.
  const contents = JSON.stringify({fbc:"fb.1."+now+"."+clickId,ua:userAgent,issued:now,version:settings.version});
  const cipher = createCipheriv("aes-256-gcm",settings.key,iv);
  cipher.setAAD(Buffer.from(FORM_ID));
  const encrypted = Buffer.concat([cipher.update(contents,"utf8"),cipher.final()]);
  return ["TGB1",iv.toString("base64url"),encrypted.toString("base64url"),cipher.getAuthTag().toString("base64url")].join(".");
}

export function prefillUrl(code: string): string | null {
  if (!tokenPattern.test(code)) return null;
  const u = new URL(FORM_PUBLIC);
  u.searchParams.set("usp","pp_url"); u.searchParams.set(CODE_ENTRY,code);
  return u.href;
}

export function validWebhookSecret(got: string | null, expected: string): boolean {
  const b = Buffer.from(got || ""), a = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a,b);
}

export function leadEvent(body: unknown, settings: Settings, now = Date.now()) {
  if (!body || typeof body !== "object") return null;
  const b = body as Record<string,unknown>;
  if (Object.keys(b).sort().join(",") !== "code,consentVersion,submittedAt" ||
      b.consentVersion !== settings.version || typeof b.code !== "string" || !tokenPattern.test(b.code) ||
      typeof b.submittedAt !== "number" || !Number.isSafeInteger(b.submittedAt) || b.submittedAt > now + 60_000 ||
      b.submittedAt < now - 10*60_000) return null;
  try {
    const [,iv,encrypted,tag] = b.code.split(".");
    const decipher = createDecipheriv("aes-256-gcm",settings.key,Buffer.from(iv,"base64url"));
    decipher.setAAD(Buffer.from(FORM_ID)); decipher.setAuthTag(Buffer.from(tag,"base64url"));
    const data = JSON.parse(Buffer.concat([decipher.update(Buffer.from(encrypted,"base64url")),decipher.final()]).toString("utf8"));
    if (data.version !== settings.version || !Number.isSafeInteger(data.issued) || data.issued > b.submittedAt ||
      b.submittedAt - data.issued > lifetime || now - data.issued > lifetime + 10*60_000 ||
      typeof data.fbc !== "string" || !/^fb\.1\.[0-9]{13}\.[A-Za-z0-9_-]{20,512}$/.test(data.fbc) ||
      typeof data.ua !== "string" || data.ua.length > 512 || /[^\x20-\x7E]/.test(data.ua)) return null;
    return {event_name:"Lead",event_time:Math.floor(b.submittedAt/1000),action_source:"website",
      // Actual completion is on Google Forms, not a fictitious first-party thank-you page.
      event_source_url:FORM_PUBLIC,event_id:createHash("sha256").update(b.code).digest("hex"),
      user_data:{fbc:data.fbc,client_user_agent:data.ua}};
  } catch { return null; }
}

export async function sendLead(event: NonNullable<ReturnType<typeof leadEvent>>, settings: Settings, send = fetch) {
  const result = await send("https://graph.facebook.com/"+settings.graph+"/"+META_PIXEL_ID+"/events", {
    method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+settings.accessToken},
    body:JSON.stringify({data:[event]}),cache:"no-store",signal:AbortSignal.timeout(8000)
  });
  if (!result.ok) return false;
  const response = await result.json();
  return response?.events_received === 1;
}

export function isFirstParty(request: Request) {return request.headers.get("origin") === META_PIXEL_ORIGIN;}
