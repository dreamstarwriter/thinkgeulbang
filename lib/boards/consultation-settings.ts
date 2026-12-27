import "server-only";
import {privacyPolicyApproved} from "@/content/privacy-policy-status";
import {boardConfig} from "./supabase";
import {formRateConfigured} from "./form-rate";
export function consultationSettings(){
  const notice=process.env.CONSULTATION_PRIVACY_NOTICE?.trim()??"";
  const version=process.env.CONSULTATION_NOTICE_VERSION?.trim()??"";
  const days=Number(process.env.CONSULTATION_RETENTION_DAYS);
  const enabled=Boolean(privacyPolicyApproved&&process.env.VERCEL_ENV==="production"&&process.env.CONSULTATION_PRIVACY_APPROVED==="true"&&process.env.CONSULTATION_ABUSE_PROTECTION_REVIEWED==="true"&&boardConfig()&&process.env.SUPABASE_SECRET_KEY?.startsWith("sb_secret_")&&formRateConfigured()&&notice&&version&&Number.isInteger(days)&&days>0&&days<=90);
  return {enabled,notice,version,days};
}
