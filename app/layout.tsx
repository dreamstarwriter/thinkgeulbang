import { NativeInteractionFeedback } from "@/components/interaction-feedback";
import { GoogleAnalytics } from "@/components/google-analytics";
import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import { metadataFor } from "@/content/metadata";
import { site } from "@/content/site";
import { analyticsPrivacyApproved } from "@/content/privacy-policy-status";
import "./globals.css";
import "@/components/reviews.css";
import "./detail-design.css";
import "./interaction-feedback.css";

export const metadata: Metadata = metadataFor("/", site.name, site.description);

export default function RootLayout({children}: {children:ReactNode}) {
  const id = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();
  // No telemetry in previews or before the owner completes privacy review.
  const analytics = analyticsPrivacyApproved && process.env.VERCEL_ENV === "production" && process.env.GA4_PRIVACY_REVIEWED === "true" && id && /^G-[A-Z0-9]+$/.test(id);
  return <html lang="ko"><body><a className="skip" href="#main">본문 바로가기</a>{children}<NativeInteractionFeedback />{analytics && id && <Suspense fallback={null}><GoogleAnalytics measurementId={id} /></Suspense>}</body></html>;
}
