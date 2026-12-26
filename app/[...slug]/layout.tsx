import type { ReactNode } from "react";
import { StructuredData } from "@/components/structured-data";
import { pageStructuredData } from "@/content/structured-data";

export default async function DetailLayout({children, params}: {
  children: ReactNode; params: Promise<{slug:string[]}>;
}) {
  const data = pageStructuredData("/" + (await params).slug.join("/"));
  return <>{data && <StructuredData data={data} />}{children}</>;
}
