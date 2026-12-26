import type { ReactNode } from "react";

/** JSON-LD is inert metadata; escaping '<' prevents closing the script element. */
export function StructuredData({data}: {data: object}): ReactNode {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{
    __html: JSON.stringify(data).replace(/</g, "\\u003c"),
  }} />;
}
