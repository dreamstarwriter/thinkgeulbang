import "server-only";

import { getVercelOidcToken } from "@vercel/oidc";
import { ExternalAccountClient } from "google-auth-library";

export async function readGoogleSheet(sheet: string, range: string): Promise<unknown> {
  const projectNumber = process.env.GCP_PROJECT_NUMBER?.trim();
  const serviceAccount = process.env.GCP_SERVICE_ACCOUNT_EMAIL?.trim();
  const pool = process.env.GCP_WORKLOAD_IDENTITY_POOL_ID?.trim();
  const provider = process.env.GCP_WORKLOAD_IDENTITY_POOL_PROVIDER_ID?.trim();
  if (!projectNumber || !serviceAccount || !pool || !provider || !sheet || !range) {
    throw new Error("configuration");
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
  return values;
}
