"use client";
import { useEffect, useState, type ComponentProps } from "react";
import { META_ADS_CONSENT_KEY, META_PIXEL_ORIGIN } from "@/content/meta-pixel";

const FORM = "https://docs.google.com/forms/d/e/1FAIpQLSf4oi2MOA6hOMq2h4jW2_gqMBhhdsNXtF5dlL6UnrBfDdpFIg/viewform";
const CLASS = "/book-writing/free-class";
const tokenPattern = /^TGB1\.[A-Za-z0-9_-]{16}\.[A-Za-z0-9_-]{32,3000}\.[A-Za-z0-9_-]{22}$/;
let prepared: {key:string;promise:Promise<string|null>;expires:number} | undefined;
function verifiedUrl(value: unknown) {
  if(typeof value!=="string") return null;
  try {
    const url=new URL(value);
    if(url.origin+url.pathname!==FORM || url.hash || url.searchParams.size!==2 ||
      url.searchParams.get("usp")!=="pp_url" || !tokenPattern.test(url.searchParams.get("entry.1507652360")||""))return null;
    return url.href;
  }catch{return null;}
}

export function FreeClassTrackedLink({version,disclosureVersion,href,...props}:
  ComponentProps<"a"> & {href:string;version:string;disclosureVersion:string}) {
  const [tracked,setTracked]=useState<string|null>(null);
  useEffect(()=>{
    if(window.location.origin!==META_PIXEL_ORIGIN || window.location.pathname!==CLASS)return;
    let disposed=false,epoch=0;
    const allowed=()=>{
      try{
        const state=JSON.parse(localStorage.getItem(META_ADS_CONSENT_KEY)||"null");
        return window.location.pathname===CLASS && state?.choice==="granted" &&
          state.disclosureVersion===disclosureVersion && state.expiresAt>Date.now();
      }catch{return false;}
    };
    const refresh=async()=>{
      const run=++epoch;
      setTracked(null);
      if(!allowed()){prepared=undefined;return;}
      const values=new URLSearchParams(location.search).getAll("fbclid");
      if(values.length!==1 || !/^[A-Za-z0-9_-]{20,512}$/.test(values[0]))return;
      const key=version+":"+values[0];
      if(!prepared || prepared.key!==key || prepared.expires<Date.now()){
        const promise=fetch("/api/meta/free-class/start",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({clickId:values[0],version}),referrerPolicy:"no-referrer",cache:"no-store"})
          .then(async res=>res.ok?verifiedUrl((await res.json()).url):null).catch(()=>null);
        prepared={key,promise,expires:Date.now()+110*60*1000};
      }
      const result=await prepared.promise;
      if(!disposed&&run===epoch&&allowed())setTracked(result);
    };
    void refresh();
    const update=()=>{void refresh();};
    window.addEventListener("tgb-meta-consent",update);
    window.addEventListener("storage",update);
    window.addEventListener("focus",update);
    return()=>{disposed=true;window.removeEventListener("tgb-meta-consent",update);window.removeEventListener("storage",update);window.removeEventListener("focus",update);};
  },[version,disclosureVersion]);
  // Link remains a standard link, even if the API is unavailable or consent denied.
  return <a {...props} href={tracked||href}/>;
}
