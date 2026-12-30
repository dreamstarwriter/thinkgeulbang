// Bound to this exact Google Form. Configuration and trigger install are separate.
// NEVER log event objects, respondent data, tracking codes, secrets or response body.
// Script properties default to disabled; no prior responses are imported.
function thinkgeulbangFreeClassLead(e) {
  const props = PropertiesService.getScriptProperties();
  if (props.getProperty("LEAD_ENABLED") !== "true" || !e || !e.response || !e.source ||
      e.source.getId() !== "13EGIL807LHCmUXyElbmUs0j7V6YJqjdL2JfEYcHi6Nc") return;
  const version = props.getProperty("LEAD_CONSENT_VERSION");
  const secret = props.getProperty("LEAD_WEBHOOK_SECRET");
  const consentTitle = props.getProperty("LEAD_CONSENT_TITLE");
  const consentAnswer = props.getProperty("LEAD_CONSENT_ANSWER");
  const codeTitle = props.getProperty("LEAD_CODE_TITLE");
  if (!version || !secret || !consentTitle || !consentAnswer || !codeTitle ||
      consentAnswer.includes("현재 광고 측정에 동의하지 않음") ||
      consentTitle.includes("준비 중") || codeTitle.includes("미사용")) return;
  let code, agreed=false, countCode=0, countConsent=0;
  e.response.getItemResponses().forEach(function(itemResponse) {
    const title=itemResponse.getItem().getTitle();
    // Only read the two configured answers, NEVER access email/phone/name or other answers.
    if(title===consentTitle){countConsent++;agreed=itemResponse.getResponse()===consentAnswer;}
    if(title===codeTitle){countCode++;code=itemResponse.getResponse();}
  });
  if (!agreed || countConsent!==1 || countCode!==1 || typeof code!=="string" ||
      !/^TGB1[.][A-Za-z0-9_-]{16}[.][A-Za-z0-9_-]{32,3000}[.][A-Za-z0-9_-]{22}$/.test(code)) return;
  const submittedAt=e.response.getTimestamp().getTime(), now=Date.now();
  if(submittedAt>now+60000 || submittedAt<now-600000)return;
  const digest=Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,code,Utilities.Charset.UTF_8);
  const key="handled_"+Utilities.base64EncodeWebSafe(digest);
  const lock=LockService.getScriptLock();
  if(!lock.tryLock(15000))return;
  try {
    // Expire only our own dedup keys; never touch unrelated project settings.
    const all=props.getProperties();
    for (const k in all) if(k.startsWith("handled_") && Number(all[k])<now-86400000)props.deleteProperty(k);
    if(props.getProperty(key))return;
    // Reserve before sending: deliberate at-most-once semantics. A failed/ambiguous
    // request is not retried automatically and may undercount rather than duplicate.
    props.setProperty(key,String(now));
  } finally {lock.releaseLock();}
  UrlFetchApp.fetch("https://www.thinkgeulbang.com/api/meta/free-class/complete",{
    method:"post",contentType:"application/json",headers:{"X-TGB-Form-Secret":secret},
    payload:JSON.stringify({code:code,consentVersion:version,submittedAt:submittedAt}),
    muteHttpExceptions:true,followRedirects:false
  });
}
