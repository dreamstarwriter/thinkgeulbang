import "server-only";

import { getVercelOidcToken } from "@vercel/oidc";
import { ExternalAccountClient } from "google-auth-library";
import { connection } from "next/server";
import { cache } from "react";
import { getLocalPublicReviews, type PublicReview } from "./public-reviews";
import { reviewHeaderStatus, parseReviewRows } from "./review-sheet-rows";

const refreshMs = 5 * 60 * 1000;
const retryMs = 20 * 1000;
let snapshot: {items: readonly PublicReview[]; expiresAt: number} | undefined;
let pending: Promise<readonly PublicReview[]> | undefined;

function configuration() {
  return {
    projectNumber: process.env.GCP_PROJECT_NUMBER?.trim(),
    serviceAccount: process.env.GCP_SERVICE_ACCOUNT_EMAIL?.trim(),
    pool: process.env.GCP_WORKLOAD_IDENTITY_POOL_ID?.trim(),
    provider: process.env.GCP_WORKLOAD_IDENTITY_POOL_PROVIDER_ID?.trim(),
    sheet: process.env.REVIEWS_SHEET_ID?.trim(),
    range: process.env.REVIEWS_SHEET_RANGE?.trim(),
  };
}

async function refresh() {
  const {projectNumber, serviceAccount, pool, provider, sheet, range} = configuration();
  if (!projectNumber || !serviceAccount || !pool || !provider || !sheet || !range) {
    throw new Error("Incomplete review sheet configuration");
  }
  const providerPath = "iam.googleapis.com/projects/" + projectNumber + "/locations/global/workloadIdentityPools/" + pool + "/providers/" + provider;
  const createAuth = (useProviderAudience: boolean) => ExternalAccountClient.fromJSON({
    type: "external_account",
    audience: "//" + providerPath,
    subject_token_type: "urn:ietf:params:oauth:token-type:jwt",
    token_url: "https://sts.googleapis.com/v1/token",
    service_account_impersonation_url: "https://iamcredentials.googleapis.com/v1/projects/-/serviceAccounts/" + encodeURIComponent(serviceAccount) + ":generateAccessToken",
    subject_token_supplier: {
      getSubjectToken: () => useProviderAudience
        ? getVercelOidcToken({audience: "https://" + providerPath})
        : getVercelOidcToken(),
    },
    scopes: ["https://www.googleapis.com/auth/spreadsheets.readonly"],
  });
  let auth = createAuth(true);
  if (!auth) throw new Error("authentication");
  const requestUrl = "https://sheets.googleapis.com/v4/spreadsheets/" + encodeURIComponent(sheet) + "/values/" + encodeURIComponent(range);
  try {
    await auth.getAccessToken();
  } catch {
    auth = createAuth(false);
    try {
      if (!auth) throw new Error("authentication");
      await auth.getAccessToken();
    } catch {
      throw new Error("authentication");
    }
  }
  let values: unknown;
  try {
    const {data} = await auth.request<{values?: unknown}>({url: requestUrl, timeout: 8000, retry: false});
    values = data.values;
  } catch {
    throw new Error("sheets_read");
  }
  const header = reviewHeaderStatus(values);
  if (!header.valid) {
    // Log only positions from our schema, never cells returned by Sheets.
    console.warn("review_sheet_header_status columns=" + header.columns +
      " missing=" + header.missing.join(",") + " duplicate=" + header.duplicate.join(","));
    throw new Error("sheet_headers");
  }
  const items = parseReviewRows(values);
  console.info("review_sheet_read_ok approved=" + items.length);
  return items;
}

export const getPublicReviews = cache(async (): Promise<readonly PublicReview[]> => {
  const useSheet = process.env.VERCEL_ENV === "production" || Object.values(configuration()).some(Boolean);
  if (!useSheet) return getLocalPublicReviews();

  // Configured pages are rendered at request time, keeping review text out of deployment HTML.
  await connection();
  if (snapshot && snapshot.expiresAt > Date.now()) return snapshot.items;
  snapshot = undefined;
  if (!pending) {
    pending = refresh().then(items => {
      snapshot = {items, expiresAt: Date.now() + refreshMs};
      return items;
    }).catch((error: unknown) => {
      const stages = ["authentication", "sheets_read", "sheet_headers"];
      const stage = error instanceof Error && stages.includes(error.message) ? error.message : "configuration";
      console.warn("review_sheet_unavailable stage=" + stage);
      snapshot = {items: [], expiresAt: Date.now() + retryMs};
      return [];
    }).finally(() => {
      pending = undefined;
    });
  }
  return pending;
});
