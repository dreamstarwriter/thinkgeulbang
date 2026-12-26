import { NextResponse,type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
export async function proxy(request:NextRequest){const url=process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;let response=NextResponse.next({request});if(url&&key){const supabase=createServerClient(url,key,{cookieOptions:{name:"thinkgeulbang-board-auth",httpOnly:true,sameSite:"lax",secure:process.env.NODE_ENV==="production",path:"/"},cookies:{getAll:()=>request.cookies.getAll(),setAll(values){for(const {name,value} of values)request.cookies.set(name,value);response=NextResponse.next({request});for(const {name,value,options} of values)response.cookies.set(name,value,options);}}});try{await supabase.auth.getUser();}catch{}}
response.headers.set("Cache-Control","private, no-store");response.headers.set("X-Robots-Tag","noindex, nofollow");return response;}
export const config={matcher:["/admin/:path*","/api/admin/:path*"]};
