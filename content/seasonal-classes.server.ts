import "server-only";

import { connection } from "next/server";
import { readGoogleSheet } from "./google-sheets.server";
import { parseSeasonalClasses, winterClasses, type SeasonalClass } from "./seasonal-classes";

type Result = { items: SeasonalClass[]; showPoster: boolean; unavailable?: boolean };

export async function getSeasonalClasses(): Promise<Result> {
  const sheet = process.env.SEASONAL_CLASSES_SHEET_ID?.trim();
  const range = process.env.SEASONAL_CLASSES_SHEET_RANGE?.trim();
  if (!sheet && !range) return { items: winterClasses, showPoster: true };

  await connection();
  try {
    if (!sheet || sheet === process.env.REVIEWS_SHEET_ID?.trim() || !range) throw new Error("configuration");
    const values = await readGoogleSheet(sheet, range);
    return { items: parseSeasonalClasses(values), showPoster: false };
  } catch {
    console.warn("seasonal_classes_sheet_unavailable");
    return { items: [], showPoster: false, unavailable: true };
  }
}
