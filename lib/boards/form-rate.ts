import "server-only";
import {createHmac} from "node:crypto";
import {isIP} from "node:net";
import {headers} from "next/headers";
import type {SupabaseClient} from "@supabase/supabase-js";
export const formRateConfigured=()=>Boolean(process.env.FORM_RATE_LIMIT_SECRET&&process.env.FORM_RATE_LIMIT_SECRET.length>=32);
export async function allowFormRequest(client:SupabaseClient,scope:"resource"|"consultation"){
  const secret=process.env.FORM_RATE_LIMIT_SECRET;
  if(!secret||secret.length<32)return false;
  const ip=(await headers()).get("x-vercel-forwarded-for")?.split(",")[0]?.trim();
  if(!ip||!isIP(ip))return false;
  const digest=createHmac("sha256",secret).update(ip).digest("hex");
  const {data,error}=await client.rpc("board_check_form_rate",{form_scope:scope,ip_digest:digest});
  return !error&&data===true;
}
