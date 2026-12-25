import type { Metadata } from "next";
import type { ReactNode } from "react";
import { metadataFor } from "@/content/metadata";
import { site } from "@/content/site";
import "./globals.css";
import "@/components/reviews.css";
import "./detail-design.css";

export const metadata: Metadata = metadataFor("/", site.name, site.description);

export default function RootLayout({children}: {children:ReactNode}) {
  return <html lang="ko"><body><a className="skip" href="#main">본문 바로가기</a>{children}</body></html>;
}
