import { NativeInteractionFeedback } from "@/components/interaction-feedback";
import { GoogleAnalytics } from "@/components/google-analytics";
import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import { metadataFor } from "@/content/metadata";
import { site } from "@/content/site";
import { privacyPolicyApproved } from "@/content/privacy-policy-status";
import "./globals.css";
import "@/components/reviews.css";
import "./detail-design.css";
import "./interaction-feedback.css";

export const metadata: Metadata = metadataFor("/", site.name, site.description);

export default function RootLayout({children}: {children:ReactNode}) {
  const id = "G-TESTLOCAL";
  // No telemetry in previews or before the owner completes privacy review.
  const analytics = process.env.VERCEL_ENV === "preview";
  return <html lang="ko"><body><a className="skip" href="#main">본문 바로가기</a>{children}{analytics && <output id="ga-qa-status" style={{position:"fixed",top:"5px",left:"5px",zIndex:10001,background:"#fff",color:"#174943",border:"2px solid #174943",padding:"6px",fontSize:"13px",pointerEvents:"none"}}>GA4 모의 검수 · 태그 미로드 · 실제 Google 전송 없음</output>}<NativeInteractionFeedback />{analytics && id && <Suspense fallback={null}><GoogleAnalytics measurementId={id} /></Suspense>}</body></html>;
}
