import "server-only";
import { cache } from "react";
import { connection } from "next/server";
import { readGoogleSheet } from "./google-sheets.server";
import { applicationDefaults, readApplicationRows, type Registration } from "./application-catalog";

export const getApplicationCatalog = cache(async (): Promise<Registration[]> => {
  await connection();
  const sheet = process.env.PROGRAMS_SHEET_ID?.trim();
  const range = process.env.PROGRAMS_SHEET_RANGE?.trim();
  if (!sheet && !range) return applicationDefaults;

  try {
    if (!sheet || !range || sheet === process.env.REVIEWS_SHEET_ID?.trim() || sheet === process.env.SEASONAL_CLASSES_SHEET_ID?.trim()) {
      throw new Error("configuration");
    }
    return readApplicationRows(await readGoogleSheet(sheet, range));
  } catch {
    console.warn("program_sheet_unavailable");
    return applicationDefaults.map(item => ({
      ...item, managed: true, status: "모집 마감", url: undefined, notice: undefined,
    }));
  }
});

export async function getApplication(id: string) {
  const program = (await getApplicationCatalog()).find(item => item.id === id);
  if (!program) throw new Error("Unknown program: " + id);
  return program;
}
