"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import { indexablePaths } from "@/content/seo-paths";

type AnalyticsWindow = Window & {dataLayer?: unknown[]; gtag?: (...args: unknown[])=>void} & Record<string,unknown>;
const choiceKey = "thinkgeulbang.analytics-consent";
const safePaths = new Set<string>(indexablePaths.filter(path=>!["/apply","/contact","/reading/consultation"].includes(path)));

export function GoogleAnalytics({measurementId}: {measurementId:string}) {
  const pathname = usePathname();
  const [choice,setChoice] = useState<"unknown"|"yes"|"no">("unknown");
  const [loaded,setLoaded] = useState(false);
  const lastPage = useRef<string | null>(null);
  const consentRef = useRef(false);
  useEffect(()=>{
    try {
      const c = localStorage.getItem(choiceKey);
      if(c==="yes"||c==="no") {consentRef.current=c==="yes";setChoice(c);}
    } catch { /* no consent storage: do not load analytics without an explicit choice */ }
  },[]);
  const configure = () => {
    if(!consentRef.current) return;
    const w=window as unknown as AnalyticsWindow;
    w.dataLayer ??= [];
    w.gtag ??= function(..._args:unknown[]) {w.dataLayer!.push(arguments)};
    w["ga-disable-"+measurementId]=false;
    w.gtag("consent","default",{analytics_storage:"denied",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
    w.gtag("consent","update",{analytics_storage:"granted"});
    w.gtag("js",new Date());
    w.gtag("config",measurementId,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,page_location:window.location.origin+"/",page_referrer:""});
    setLoaded(true);
  };
  useEffect(()=>{
    if(choice!=="yes" || !loaded) return;
    const w=window as unknown as AnalyticsWindow;
    const permitted=safePaths.has(pathname) && !window.location.search && !window.location.hash;
    w["ga-disable-"+measurementId]=!permitted;
    if(!permitted || lastPage.current===pathname) return;
    w.gtag?.("event","page_view",{send_to:measurementId,page_location:window.location.origin+pathname,page_referrer:""});
    lastPage.current=pathname;
  },[choice,loaded,pathname,measurementId]);
  function decide(next:"yes"|"no") {
    consentRef.current=next==="yes";
    try {localStorage.setItem(choiceKey,next)} catch { /* session-only choice */ }
    if(next==="no"){
      const w=window as unknown as AnalyticsWindow;w["ga-disable-"+measurementId]=true;
      w.gtag?.("consent","update",{analytics_storage:"denied"});
      lastPage.current=null;
    } else if(loaded) {
      const w=window as unknown as AnalyticsWindow;w["ga-disable-"+measurementId]=false;w.gtag?.("consent","update",{analytics_storage:"granted"});
    }
    setChoice(next);
  }
  return <>
    {choice==="yes" && safePaths.has(pathname) && <Script id="thinkgeulbang-ga4" src={"https://www.googletagmanager.com/gtag/js?id="+measurementId} strategy="afterInteractive" onReady={configure} />}
    {choice==="unknown" ? <aside aria-label="방문 통계 동의" className="analytics-choice">
      <p>방문 통계 수집을 허용하시겠습니까? 동의하지 않아도 홈페이지를 이용하실 수 있습니다.</p>
      <div><button className="pill filled" onClick={()=>decide("yes")}>허용</button> <button className="pill" onClick={()=>decide("no")}>거부</button></div>
    </aside> : <button className="analytics-preferences" onClick={()=>{decide("no"); setChoice("unknown")}}>방문 통계 설정</button>}
    <style jsx>{`
      .analytics-choice {position:fixed;z-index:100;bottom:18px;right:18px;max-width:min(390px,calc(100vw - 36px));padding:1rem;background:var(--paper);border:1px solid var(--green);border-radius:12px;box-shadow:0 4px 20px #0002;}
      .analytics-choice p {font-size:.9rem;margin-bottom:.5rem}
      .analytics-preferences {position:fixed;bottom:4px;right:12px;z-index:30;font-size:.75rem;color:var(--green);background:var(--paper);padding:4px;border:1px solid var(--line);border-radius:4px;}
    `}</style>
  </>;
}
