import { isFirstParty, issueCode, leadSettings, prefillUrl } from "@/lib/meta/free-class-lead";
export const runtime = "nodejs";
const options = {headers:{"Cache-Control":"no-store"}};
export async function POST(request: Request) {
  const settings=leadSettings();
  if (!settings || !isFirstParty(request)) return Response.json({url:null},{...options,status:403});
  try {
    const text=await request.text();
    if (text.length>1024) return Response.json({url:null},{...options,status:400});
    const body=JSON.parse(text);
    if (Object.keys(body).sort().join(",") !== "clickId,version" || body.version!==settings.version) return Response.json({url:null},{...options,status:400});
    const code=issueCode(body.clickId,request.headers.get("user-agent"),settings);
    return Response.json({url:code?prefillUrl(code):null},options);
  }catch{return Response.json({url:null},{...options,status:400});}
}
