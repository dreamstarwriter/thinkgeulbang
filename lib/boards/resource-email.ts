import "server-only";

/** Transactional delivery only. No marketing content or customer data in logs. */
export function resourceEmailConfig(){
  const apiKey=process.env.RESEND_API_KEY?.trim();
  const from=process.env.RESOURCE_MAIL_FROM?.trim();
  const replyTo=process.env.RESOURCE_MAIL_REPLY_TO?.trim();
  if(!apiKey||!apiKey.startsWith("re_")||!from||!/^\S+@[^\s@]+\.[^\s@]+$/.test(from)||/[\r\n]/.test(from))return null;
  return {apiKey,from,replyTo:replyTo&&/^\S+@[^\s@]+\.[^\s@]+$/.test(replyTo)?replyTo:undefined};
}

export async function sendResourceEmail(input:{requestId:string;email:string;title:string;files:{name:string;url:string}[]}){
  const config=resourceEmailConfig();
  if(!config||!input.files.length)return false;
  const text=[
    "안녕하세요. 생각글방입니다.",
    "",
    `신청하신 ‘${input.title}’ 자료를 보내드립니다.`,
    "아래 링크에서 신청 자료를 내려받으실 수 있습니다. 링크는 발송 시점부터 72시간 동안 사용할 수 있습니다.",
    "",
    ...input.files.flatMap(file=>[file.name,file.url,""]),
    "자료 신청을 직접 하지 않으셨다면 이 메일은 무시하셔도 됩니다.",
    "감사합니다. 생각글방 글쓰기연구소"
  ].join("\n");
  return deliver(config,input.email,`[생각글방] 신청하신 무료 자료 안내 – ${input.title.replace(/[\r\n]/g," ").slice(0,160)}`,text,`resource-request/${input.requestId}`);
}

/** Only called by the authenticated Production admin action. No customer data or files. */
export async function sendResourceTestEmail(recipient:string){
  const config=resourceEmailConfig();
  if(!config?.replyTo||config.replyTo.toLowerCase()!==recipient.toLowerCase())return false;
  const bucket=Math.floor(Date.now()/300000);
  return deliver(config,config.replyTo,"[생각글방] 이메일 발송 연결 테스트","안녕하세요. 생각글방입니다.\n\n홈페이지 서버의 이메일 발송 연결을 확인하기 위한 운영자 전용 테스트 메일입니다.\n고객 신청이나 자료 다운로드는 포함되지 않습니다.\n\n감사합니다. 생각글방 글쓰기연구소",`resource-admin-test/${bucket}`);
}

async function deliver(config:NonNullable<ReturnType<typeof resourceEmailConfig>>,recipient:string,subject:string,text:string,idempotencyKey:string){
  try{
    const response=await fetch("https://api.resend.com/emails",{
      method:"POST",cache:"no-store",signal:AbortSignal.timeout(12000),
      headers:{"Authorization":`Bearer ${config.apiKey}`,"Content-Type":"application/json","Idempotency-Key":idempotencyKey},
      body:JSON.stringify({from:`생각글방 <${config.from}>`,to:[recipient],subject,text,...(config.replyTo?{reply_to:config.replyTo}:{})})
    });
    if(!response.ok)return false;
    const result=await response.json() as {id?:unknown};
    return typeof result.id==="string"&&result.id.length>0;
  }catch{return false;}
}
