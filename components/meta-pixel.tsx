"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import {
  META_ADS_CONSENT_DAYS, META_ADS_CONSENT_KEY, META_PIXEL_ORIGIN,
  metaPageViewUrl, metaConsultationLeadUrl, metaPublicPath,
} from "@/content/meta-pixel";

import type { MetaPrivacyDisclosure } from "@/content/meta-privacy-review";

type Choice = "granted" | "denied" | "unknown";
const PublicPageContext = createContext<(path: string) => void>(() => {});
const ConsultationLeadContext = createContext<(token: string) => void>(() => {});
export function useConsultationLead() { return useContext(ConsultationLeadContext); }
const expiryMs = META_ADS_CONSENT_DAYS * 24 * 60 * 60 * 1000;

function storedChoice(disclosureVersion: string): Choice {
  try {
    const record = JSON.parse(localStorage.getItem(META_ADS_CONSENT_KEY) || "null");
    if (!record || record.disclosureVersion !== disclosureVersion || !Number.isFinite(record.expiresAt) || record.expiresAt <= Date.now()) return "unknown";
    return record.choice === "granted" || record.choice === "denied" ? record.choice : "unknown";
  } catch { return "unknown"; }
}

// The public Header is present only on rendered visitor pages. This marker keeps
// admin, API, missing posts and 404s out of the measurement even on SPA navigation.
export function MetaPublicPage() {
  const pathname = usePathname();
  const mark = useContext(PublicPageContext);
  useEffect(() => { mark(pathname); }, [mark, pathname]);
  return null;
}

export function MetaPixel({ children, disclosure, freeClassLeadVersion }: { children: ReactNode; disclosure: MetaPrivacyDisclosure; freeClassLeadVersion?: string }) {
  const pathname = usePathname();
  // Re-consent if any published disclosure field changes. This contains only public notice text.
  const disclosureVersion = JSON.stringify(disclosure) + (freeClassLeadVersion ? ":"+freeClassLeadVersion : "");
  const [choice, setChoice] = useState<Choice>("unknown");
  const [ready, setReady] = useState(false);
  const [renderedPath, setRenderedPath] = useState<string | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [adultConfirmed, setAdultConfirmed] = useState(false);
  const [transferConfirmed, setTransferConfirmed] = useState(false);
  const [adsConfirmed, setAdsConfirmed] = useState(false);
  const lastVisit = useRef<string | null>(null);
  const lastTimestamp = useRef(0);
  const consumedLeads = useRef(new Set<string>());
  const currentChoice = useRef<Choice>("unknown");
  const sessionOnly = useRef(false);

  useEffect(() => {
    if (window.location.origin !== META_PIXEL_ORIGIN) return;
    const sync = () => {
      if (sessionOnly.current) return;
      currentChoice.current = storedChoice(disclosureVersion);
      setChoice(currentChoice.current);
    };
    sync();
    setReady(true);
    const storageChanged = (event: StorageEvent) => {
      if (event.key === META_ADS_CONSENT_KEY || event.key === null) {
        sessionOnly.current = false;
        sync();
      }
    };
    window.addEventListener("storage", storageChanged);
    window.addEventListener("pageshow", sync);
    window.addEventListener("focus", sync);
    return () => {
      window.removeEventListener("storage", storageChanged);
      window.removeEventListener("pageshow", sync);
      window.removeEventListener("focus", sync);
    };
  }, [disclosureVersion]);

  useEffect(() => {
    // Returning after another route counts as a new visit, but Strict Mode,
    // rerenders, query-only and hash-only changes do not duplicate a PageView.
    if (lastVisit.current !== pathname) lastVisit.current = null;
    setRenderedPath(previous => previous === pathname ? previous : null);
    setSettingsOpen(false);
    setAdultConfirmed(false);
    setTransferConfirmed(false);
    setAdsConfirmed(false);
  }, [pathname]);

  const eligible = ready && renderedPath === pathname && metaPublicPath(pathname) !== null;
  function canSend() {
    if (!eligible || choice !== "granted" || currentChoice.current !== "granted" ||
        window.location.origin !== META_PIXEL_ORIGIN || window.location.pathname !== pathname) return false;

    // Recheck persistence at send time, including consent expiry or another
    // tab's withdrawal. A storage-blocked visitor may consent for this tab only.
    if (!sessionOnly.current && storedChoice(disclosureVersion) !== "granted") {
      currentChoice.current = storedChoice(disclosureVersion);
      setChoice(currentChoice.current);
      return false;
    }
    return true;
  }

  function send(url: string, timestamp: number) {
    lastTimestamp.current = timestamp;
    // No Meta SDK, form listeners, cookies created by our code, advanced match,
    // noscript markup, form values or other user-supplied values.
    const pixel = new window.Image(1, 1);
    pixel.referrerPolicy = "no-referrer";
    pixel.src = url;
  }

  useEffect(() => {
    if (lastVisit.current === pathname || !canSend()) return;
    const timestamp = Math.max(Date.now(), lastTimestamp.current + 1);
    const url = metaPageViewUrl(pathname, timestamp);
    if (!url) return;
    lastVisit.current = pathname;
    send(url, timestamp);
  }, [choice, eligible, pathname]);

  function reportConsultationLead(token: string) {
    // Only the verified consultation server action returns this random token.
    // Consume it even when consent is absent, so later consent never backfills
    // a prior submission. Keep tokens solely in memory, never send them to Meta.
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(token) ||
        consumedLeads.current.has(token)) return;
    consumedLeads.current.add(token);
    if (pathname !== "/consultation" || !canSend()) return;
    const timestamp = Math.max(Date.now(), lastTimestamp.current + 1);
    const url = metaConsultationLeadUrl(timestamp);
    if (url) send(url, timestamp);
  }

  function decide(next: "granted" | "denied") {
    if (next === "granted" && (!adultConfirmed || !transferConfirmed || !adsConfirmed)) return;
    currentChoice.current = next;
    try {
      localStorage.setItem(META_ADS_CONSENT_KEY, JSON.stringify({
        choice: next, expiresAt: Date.now() + expiryMs, disclosureVersion,
      }));
      sessionOnly.current = false;
    } catch { sessionOnly.current = true; }
    setChoice(next);
    if (freeClassLeadVersion) window.dispatchEvent(new Event("tgb-meta-consent"));
    setSettingsOpen(false);
    setAdultConfirmed(false);
    setTransferConfirmed(false);
    setAdsConfirmed(false);
  }

  return <PublicPageContext.Provider value={setRenderedPath}>
    <ConsultationLeadContext.Provider value={reportConsultationLead}>{children}</ConsultationLeadContext.Provider>
    {eligible && (choice === "unknown" || settingsOpen ? (
      <aside className="meta-ad-choice" aria-label="Meta 광고 측정 동의">
        <h2>광고 측정 쿠키 및 데이터 전송 설정</h2>
        <p>선택 동의 시 홈·소개 및 성인 대상 책쓰기·글쓰기·성장 프로그램 등 측정 대상 공개 페이지 조회(PageView), 픽셀 ID, 시각 및 접속 정보(IP, 브라우저 정보, 브라우저가 허용한 Meta 쿠키)가 Meta로 전송될 수 있습니다. {freeClassLeadVersion ? "책쓰기 무료 특강은 광고 클릭 식별자와 브라우저 정보가 암호화된 단기 연결 코드로 Google 설문지에 연결되며, 별도 선택 동의 후 실제 제출 성공 시에만 Meta에 Lead 이벤트와 광고 클릭 식별자·브라우저 정보·제출 시각을 전송합니다. 이름·이메일·전화번호 등 신청서 입력값은 보내지 않습니다." : "신청 완료 이벤트와 신청서 입력값은 전송하지 않습니다."} 거부하거나 철회해도 홈페이지 이용과 수강 신청에 영향이 없습니다.</p>
        <dl className="meta-ad-disclosure">
          <dt>이전받는 자 및 연락처</dt><dd>{disclosure.recipient} · {disclosure.contact}</dd>
          <dt>이전 국가</dt><dd>{disclosure.countries}</dd>
          <dt>목적</dt><dd>{disclosure.purpose}</dd>
          <dt>이전 시기와 방법</dt><dd>동의 후 해당 페이지를 열 때 브라우저에서 HTTPS 이미지 요청으로 전송</dd>
          <dt>보유 및 이용 기간</dt><dd>{disclosure.retention}</dd>
          <dt>고지 기준일</dt><dd>{disclosure.effectiveDate}</dd>
        </dl>
        <a href="/privacy">개인정보처리방침</a> · <a href={disclosure.source} target="_blank" rel="noopener noreferrer">Meta 처리 안내</a>
        <div className="meta-ad-checks">
          <label><input type="checkbox" checked={adultConfirmed} onChange={e => setAdultConfirmed(e.target.checked)} /> 만 19세 이상 성인입니다.</label>
          <label><input type="checkbox" checked={adsConfirmed} onChange={e => setAdsConfirmed(e.target.checked)} /> 광고 효과 측정을 위한 데이터 처리에 동의합니다. (선택)</label>
          <label><input type="checkbox" checked={transferConfirmed} onChange={e => setTransferConfirmed(e.target.checked)} /> Meta로의 광고 측정 데이터 국외 이전에 동의합니다. (선택)</label>
        </div>
        <div className="meta-ad-buttons">
          <button type="button" className="pill" onClick={() => decide("denied")}>거부</button>
          <button type="button" className="pill" disabled={!adultConfirmed || !transferConfirmed || !adsConfirmed} onClick={() => decide("granted")}>동의</button>
        </div>
      </aside>
    ) : (
      <button type="button" className="meta-ad-preferences" onClick={() => setSettingsOpen(true)}>광고 추적 설정</button>
    ))}
    <style jsx>{`
      .meta-ad-choice {position:fixed;z-index:101;bottom:18px;left:18px;max-width:min(390px,calc(100vw - 36px));max-height:calc(100dvh - 36px);overflow:auto;padding:1rem;background:var(--paper);color:var(--ink);border:1px solid var(--green);border-radius:12px;box-shadow:0 4px 20px #0002;}
      .meta-ad-choice h2 {font-size:1rem;margin:0 0 .5rem;color:var(--green);}
      .meta-ad-choice p {font-size:.9rem;margin:0 0 .5rem;line-height:1.5;}
      .meta-ad-disclosure {font-size:.85rem;margin:.5rem 0;line-height:1.5;}
      .meta-ad-disclosure dt {font-weight:700;margin-top:.3rem;}
      .meta-ad-disclosure dd {margin:0;}
      .meta-ad-choice a {font-size:.88rem;text-decoration:underline;}
      .meta-ad-checks {display:grid;gap:.35rem;margin-top:.6rem;font-size:.85rem;}
      .meta-ad-checks label {display:flex;align-items:flex-start;gap:.4rem;}
      .meta-ad-checks input {width:1rem;height:1rem;flex:none;accent-color:var(--green);margin-top:.2rem;}
      .meta-ad-buttons button:disabled {opacity:.5;cursor:not-allowed;}
      .meta-ad-buttons {display:flex;gap:.5rem;margin-top:.7rem;}
      .meta-ad-buttons button {flex:1;min-height:44px;}
      .meta-ad-preferences {position:fixed;bottom:4px;left:12px;z-index:31;font-size:.75rem;color:var(--green);background:var(--paper);padding:5px 8px;border:1px solid var(--line);border-radius:4px;}
      @media (max-width:760px) {
        /* Keep the existing mobile home quick-application buttons unobstructed. */
        :global(body:has(.mobile-actions)) .meta-ad-choice {bottom:calc(76px + env(safe-area-inset-bottom));max-height:calc(100dvh - 96px - env(safe-area-inset-bottom));}
        :global(body:has(.mobile-actions)) .meta-ad-preferences {bottom:calc(68px + env(safe-area-inset-bottom));}
        /* If GA4 is approved separately later, do not stack both prompts. */
        :global(body:has(.analytics-choice)) .meta-ad-choice {top:18px;bottom:auto;max-height:calc(50dvh - 24px);}
      }
    `}</style>
  </PublicPageContext.Provider>;
}
