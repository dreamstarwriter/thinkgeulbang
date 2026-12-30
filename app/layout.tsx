import { NativeInteractionFeedback } from "@/components/interaction-feedback";
import { GoogleAnalytics } from "@/components/google-analytics";
import { MetaPixel } from "@/components/meta-pixel";
import { reviewedMetaDisclosure } from "@/content/meta-privacy-review";
import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import { metadataFor } from "@/content/metadata";
import { site } from "@/content/site";
import { privacyPolicyApproved } from "@/content/privacy-policy-status";
import "./globals.css";
import "@/components/reviews.css";
import "./detail-design.css";
import "./interaction-feedback.css";

export const metadata: Metadata = {
  ...metadataFor("/", site.name, site.description),
  // Domain ownership verification is static metadata, not an advertising tracker.
  verification: {
    other: { "facebook-domain-verification": "d0yq9sh068cqj9jzgketr8octd0i82" },
  },
};

export default function RootLayout({children}: {children:ReactNode}) {
  const id = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();
  // No telemetry in previews or before the owner completes privacy review.
  const analytics = privacyPolicyApproved && process.env.VERCEL_ENV === "production" && process.env.GA4_PRIVACY_REVIEWED === "true" && id && /^G-[A-Z0-9]+$/.test(id);
  // Keep existing analytics and all form approval flags unchanged. Meta requests
  // are possible only on the approved production domain after privacy review.
  const disclosure = reviewedMetaDisclosure();
  const meta = privacyPolicyApproved && process.env.VERCEL_ENV === "production" && process.env.META_PIXEL_PRIVACY_REVIEWED === "true" && disclosure;
  return <html lang="ko"><body><a className="skip" href="#main">본문 바로가기</a>{meta ? <Suspense fallback={children}><MetaPixel disclosure={meta}>{children}</MetaPixel></Suspense> : children}<NativeInteractionFeedback />{analytics && id && <Suspense fallback={null}><GoogleAnalytics measurementId={id} /></Suspense>}</body></html>;
}
