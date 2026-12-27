import "server-only";
import { privacyPolicyApproved } from "@/content/privacy-policy-status";
import { formRateConfigured } from "./form-rate";
import { resourceEmailConfig } from "./resource-email";
import { boardConfig } from "./supabase";
export function resourceRequestSettings(){
  const notice=process.env.RESOURCE_LEADS_PRIVACY_NOTICE?.trim()??"";
  const marketingNotice=process.env.RESOURCE_MARKETING_PRIVACY_NOTICE?.trim()??"";
  const version=process.env.RESOURCE_LEADS_NOTICE_VERSION?.trim()??"";
  const days=Number(process.env.RESOURCE_LEADS_RETENTION_DAYS);
  const marketingDays=Number(process.env.RESOURCE_MARKETING_RETENTION_DAYS);
  const enabled=Boolean(privacyPolicyApproved&&process.env.VERCEL_ENV==="production"&&process.env.RESOURCE_LEADS_PRIVACY_APPROVED==="true"&&process.env.RESOURCE_LEADS_DELIVERY_MODE==="automatic_email"&&resourceEmailConfig()&&formRateConfigured()&&process.env.RESOURCE_LEADS_ABUSE_PROTECTION_REVIEWED==="true"&&boardConfig()&&process.env.SUPABASE_SECRET_KEY?.startsWith("sb_secret_")&&notice&&version&&Number.isInteger(days)&&days>=3&&days<=365);
  const marketingEnabled=Boolean(enabled&&marketingNotice&&Number.isInteger(marketingDays)&&marketingDays>0&&marketingDays<=730);
  return {enabled,notice,version,days,marketingEnabled,marketingNotice,marketingDays};
}
