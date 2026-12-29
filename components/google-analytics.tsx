"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import Link from "@/components/interaction-feedback";

// Independent of SEO: intentionally omit all student, application, inquiry,
// admin, resource/download, board and review pages. New pages default to off.
const safePaths = new Set([
  "/", "/about", "/about/author", "/about/books", "/about/lecture",
  "/book-writing/regular", "/book-writing/free-class", "/book-writing/published",
  "/writing/21-day", "/writing/ebook", "/writing/brunch", "/writing/one-sentence",
  "/writing/challenge", "/growth/self-development", "/growth/ai", "/bookclub/adult",
]);
const choiceKey = "thinkgeulbang.analytics-consent.v2";
const consentDays = 60;
type Choice = "unknown" | "yes" | "no";
type AnalyticsWindow = {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
} & Record<string, unknown>;
function eligible(url: URL) {
  return url.origin === location.origin && safePaths.has(url.pathname) &&
    !url.search && !url.hash;
}
function currentEligible() { return eligible(new URL(location.href)); }
function readChoice(): Choice {
  try {
    const stored = JSON.parse(localStorage.getItem(choiceKey) ?? "null");
    if (stored && (stored.choice === "yes" || stored.choice === "no") &&
        Number.isFinite(stored.expires) && stored.expires > Date.now()) return stored.choice;
  } catch { /* unsupported, malformed or expired: no consent */ }
  return "unknown";
}
function clearCookies() {
  const names = document.cookie.split(";").map(item=>item.trim().split("=")[0])
    .filter(name=>name === "_ga" || name.startsWith("_ga_"));
  const hostname = location.hostname;
  const domains = [hostname, "."+hostname];
  const labels = hostname.split(".");
  if (labels.length > 2) domains.push(labels.slice(-2).join("."), "."+labels.slice(-2).join("."));
  for (const name of names) {
    document.cookie = name+"=; Max-Age=0; Path=/; SameSite=Lax";
    for (const domain of domains) document.cookie = name+"=; Max-Age=0; Path=/; SameSite=Lax; Domain="+domain;
  }
}
export function GoogleAnalytics({measurementId}: {measurementId:string}) {
  const pathname = usePathname();
  const query = useSearchParams();
  const [choice, setChoice] = useState<Choice>("unknown");
  const [ready, setReady] = useState(false);
  const [allowedPage, setAllowedPage] = useState(false);
  const [settings, setSettings] = useState(false);
  const [ageConfirmed, setAgeConfirmed] = useState(false);
  const [transferConfirmed, setTransferConfirmed] = useState(false);
  const [error, setError] = useState("");
  const choiceRef = useRef<Choice>("unknown");
  const started = useRef(false);
  const loaded = useRef(false);
  const scriptRef = useRef<HTMLScriptElement | null>(null);
  const lastPage = useRef<string | null>(null);
  const disable = () => {
    (window as unknown as AnalyticsWindow)["ga-disable-"+measurementId] = true;
    lastPage.current = null;
  };
  const permit = () => choiceRef.current === "yes" && readChoice() === "yes" && currentEligible();
  const stop = () => {
    disable();
    scriptRef.current?.remove();
    clearCookies();
  };

  useEffect(()=>{
    disable();
    const initial = readChoice();
    choiceRef.current = initial;
    setChoice(initial);
    setReady(true);
    setAllowedPage(currentEligible());
    if (initial !== "yes") clearCookies();
    const update = () => {
      const ok = permit();
      setAllowedPage(currentEligible());
      if (!ok) disable();
      if (started.current && !currentEligible()) {
        // Back/forward, hash changes and other navigation must not leave a
        // loaded third-party tag on a sensitive page. Reload without the tag.
        location.reload();
      }
    };
    function leaving(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      if (!started.current) return;
      const target = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null;
      if (!target || (target.target && target.target !== "_self") || target.hasAttribute("download")) return;
      const url = new URL(target.href);
      if (url.origin === location.origin && !eligible(url)) {
        disable();
        // Native document navigation avoids retaining GA in Next's shared layout.
        event.preventDefault();
        event.stopImmediatePropagation();
        location.assign(url.href);
      }
    }
    const storage = (event: StorageEvent) => {
      if (event.key !== choiceKey && event.key !== null) return;
      const next = readChoice();
      choiceRef.current = next;
      setChoice(next);
      if (next !== "yes") { stop(); if (started.current) location.reload(); }
    };
    const checkExpiry = () => {
      if (choiceRef.current === "yes" && readChoice() !== "yes") {
        choiceRef.current = "unknown";
        setChoice("unknown");
        stop();
        if (started.current) location.reload();
      }
    };
    // The link capture covers current navigation controls. Also disable before
    // any History API writes that could put a query, hash or excluded path in
    // the address bar, even before React receives its route notification.
    const originalPush = history.pushState;
    const originalReplace = history.replaceState;
    function guard(action: History["pushState"]) {
      return function(this: History, ...args: Parameters<History["pushState"]>) {
        if (started.current && args[2] != null) {
          const destination = new URL(String(args[2]), location.href);
          if (!eligible(destination)) disable();
        }
        return action.apply(this, args);
      };
    }
    const guardedPush = guard(originalPush);
    const guardedReplace = guard(originalReplace);
    history.pushState = guardedPush;
    history.replaceState = guardedReplace;
    const timer = window.setInterval(checkExpiry, 30000);
    document.addEventListener("click", leaving, true);
    window.addEventListener("popstate", update, true);
    window.addEventListener("hashchange", update, true);
    window.addEventListener("pageshow", update);
    window.addEventListener("storage", storage);
    document.addEventListener("visibilitychange", checkExpiry);
    return ()=>{
      disable();
      window.clearInterval(timer);
      if (history.pushState === guardedPush) history.pushState = originalPush;
      if (history.replaceState === guardedReplace) history.replaceState = originalReplace;
      document.removeEventListener("click", leaving, true);
      window.removeEventListener("popstate", update, true);
      window.removeEventListener("hashchange", update, true);
      window.removeEventListener("pageshow", update);
      window.removeEventListener("storage", storage);
      document.removeEventListener("visibilitychange", checkExpiry);
    };
  // This document owns its one tag. A change in measurement ID requires a fresh build.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[measurementId]);

  useEffect(()=>{
    if (!ready) return;
    const ok = currentEligible();
    setAllowedPage(ok);
    if (!ok) {
      disable();
      if (started.current) location.reload();
      return;
    }
    if (!permit()) { disable(); return; }
    const w = window as unknown as AnalyticsWindow;
    const sendPage = () => {
      if (!permit() || lastPage.current === location.pathname) return;
      w["ga-disable-"+measurementId] = false;
      w.gtag?.("event","page_view",{send_to:measurementId,page_location:location.origin+location.pathname,page_referrer:""});
      lastPage.current = location.pathname;
    };
    if (loaded.current) { sendPage(); return; }
    if (started.current) return;
    started.current = true;
    const tag = document.createElement("script");
    scriptRef.current = tag;
    tag.async = true;
    tag.referrerPolicy = "no-referrer";
    tag.src = "https://www.googletagmanager.com/gtag/js?id="+encodeURIComponent(measurementId);
    // No Google code or consent-mode pings until both choices are explicitly made.
    w.dataLayer ??= [];
    w.gtag = function() { w.dataLayer!.push(arguments); };
    w.gtag("consent","default",{analytics_storage:"denied",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
    tag.onload = () => {
      if (!permit()) { disable(); return; }
      w["ga-disable-"+measurementId] = false;
      w.gtag?.("consent","update",{analytics_storage:"granted"});
      w.gtag?.("js",new Date());
      w.gtag?.("config",measurementId,{
        send_page_view:false, allow_google_signals:false, allow_ad_personalization_signals:false,
        cookie_expires:consentDays*86400, cookie_update:false, cookie_domain:"none",
        page_location:location.origin+location.pathname, page_referrer:"",
      });
      loaded.current = true;
      sendPage();
    };
    tag.onerror = () => { disable(); started.current=false; tag.remove(); scriptRef.current=null; };
    document.head.appendChild(tag);
  // Route changes, including query-only changes, re-check the browser URL itself.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[ready, choice, pathname, query, measurementId]);

  function decide(next: "yes" | "no") {
    if (next === "yes" && (!ageConfirmed || !transferConfirmed || !currentEligible())) return;
    try {
      localStorage.setItem(choiceKey, JSON.stringify({choice:next,expires:Date.now()+consentDays*86400000}));
    } catch {
      if (next === "yes") { setError("브라우저에 동의 설정을 저장할 수 없어 방문 통계를 사용하지 않습니다."); return; }
      try { localStorage.removeItem(choiceKey); } catch { /* block this document regardless */ }
    }
    choiceRef.current = next;
    setChoice(next);
    setSettings(false);
    setAgeConfirmed(false);
    setTransferConfirmed(false);
    setError("");
    if (next === "no") { stop(); if (started.current && readChoice() !== "yes") location.reload(); }
  }

  if (!ready || pathname.startsWith("/admin") || pathname.startsWith("/api")) return null;
  const show = (choice === "unknown" && allowedPage) || settings;
  return <>
    {show ? <aside aria-label="방문 통계 동의" className="analytics-choice">
      <p><strong>선택적 방문 통계</strong></p>
      <p>홈페이지 개선을 위해 Google Analytics를 이용합니다. 거부해도 이용에 불이익이 없으며 언제든 철회할 수 있습니다. 사용자·이벤트 데이터는 2개월 보관합니다. <Link href="/privacy">개인정보처리방침 및 국외 이전 안내</Link></p>
      {choice === "yes" && <p>현재 방문 통계 수집을 허용한 상태입니다.</p>}
      {allowedPage && <>
        <label><input type="checkbox" checked={ageConfirmed} onChange={e=>setAgeConfirmed(e.target.checked)} /> 저는 만 14세 이상입니다.</label>
        <label><input type="checkbox" checked={transferConfirmed} onChange={e=>setTransferConfirmed(e.target.checked)} /> 위 개인정보처리방침의 국외 이전 안내를 확인하고 별도로 동의합니다.</label>
      </>}
      {error && <p role="alert">{error}</p>}
      <div className="analytics-buttons">
        {allowedPage && <button type="button" className="pill filled" disabled={!ageConfirmed||!transferConfirmed} onClick={()=>decide("yes")}>통계 수집 허용</button>}
        <button type="button" className="pill" onClick={()=>decide("no")}>{choice==="yes"?"동의 철회":"거부"}</button>
      </div>
    </aside> : (allowedPage || choice==="yes") && <button type="button" className="analytics-preferences" onClick={()=>setSettings(true)}>방문 통계 설정</button>}
    <style jsx>{`
      .analytics-choice {position:fixed;z-index:100;bottom:18px;right:18px;max-width:min(390px,calc(100vw - 36px));padding:1rem;background:var(--paper);border:1px solid var(--green);border-radius:12px;box-shadow:0 4px 20px #0002;}
      .analytics-choice p {font-size:.9rem;margin-bottom:.5rem}
      .analytics-choice label {display:flex;align-items:flex-start;gap:.5rem;font-size:.85rem;margin:.45rem 0;line-height:1.5;}
      .analytics-choice label input {margin-top:.25rem;}
      .analytics-buttons {display:flex;gap:.5rem;flex-wrap:wrap;margin-top:.75rem;}
      .analytics-buttons button:disabled {opacity:.5;cursor:not-allowed;}
      .analytics-preferences {position:fixed;bottom:4px;right:12px;z-index:30;font-size:.75rem;color:var(--green);background:var(--paper);padding:4px;border:1px solid var(--line);border-radius:4px;}
    `}</style>
  </>;
}
