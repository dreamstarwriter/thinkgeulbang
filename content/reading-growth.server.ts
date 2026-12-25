import "server-only";

import { connection } from "next/server";
import { readGoogleSheet } from "./google-sheets.server";
import { parseReadingTab, readingTabs } from "./reading-growth";
import type { PublicReview } from "./public-reviews";

type ReadingTabResult = {
  status: "ready" | "unconfigured" | "error";
  items: PublicReview[];
};

export async function getReadingGrowth() {
  const sheet = process.env.REVIEWS_SHEET_ID?.trim();
  if (!sheet) {
    const unconfigured: ReadingTabResult = { status: "unconfigured", items: [] };
    return { reviews: unconfigured, cases: unconfigured, reports: unconfigured };
  }
  await connection();

  const load = async (tab: keyof typeof readingTabs, end: string): Promise<ReadingTabResult> => {
    try {
      const values = await readGoogleSheet(sheet, "'" + readingTabs[tab].name + "'!A1:" + end);
      return { status: "ready", items: parseReadingTab(tab, values) };
    } catch (error) {
      const message = error instanceof Error ? error.message : "";
      const stage = ["configuration", "authentication", "sheets_read", "sheet_headers"].includes(message) ? message : "unknown";
      console.warn("reading_growth_sheet_unavailable tab=" + tab + " stage=" + stage);
      return { status: stage === "configuration" ? "unconfigured" : "error", items: [] };
    }
  };

  const [reviews, cases, reports] = await Promise.all([load("reviews", "L"), load("cases", "K"), load("reports", "I")]);
  return { reviews, cases, reports };
}
