import "server-only";
import { createClient } from "@supabase/supabase-js";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
export function boardConfig(){const url=process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();const key=process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();return url&&key?{url,key}:null;}
const noCacheFetch:typeof fetch=(input,init)=>fetch(input,{...init,cache:"no-store",signal:init?.signal??AbortSignal.timeout(8000)});
export function publicBoardClient(){const config=boardConfig();if(!config)return null;return createClient(config.url,config.key,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false},global:{fetch:noCacheFetch}});}
export async function adminBoardClient(){const config=boardConfig();if(!config)return null;const cookieStore=await cookies();return createServerClient(config.url,config.key,{global:{fetch:noCacheFetch},cookieOptions:{name:"thinkgeulbang-board-auth",httpOnly:true,sameSite:"lax",secure:process.env.NODE_ENV==="production",path:"/"},cookies:{getAll:()=>cookieStore.getAll(),setAll(values){try{for(const {name,value,options} of values)cookieStore.set(name,value,options);}catch{/* Server Components cannot write cookies. Admin proxy refreshes them. */}}}});}
export async function adminSession(){const client=await adminBoardClient();if(!client)return null;try{const {data:{user},error}=await client.auth.getUser();if(error||!user)return null;const {data:allowed,error:permissionError}=await client.from("board_admins").select("user_id").eq("user_id",user.id).maybeSingle();return !permissionError&&allowed?{client,user}:null;}catch{return null;}}
