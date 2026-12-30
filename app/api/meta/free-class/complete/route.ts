import { leadEvent, leadSettings, sendLead, validWebhookSecret } from "@/lib/meta/free-class-lead";
export const runtime="nodejs";
const options={headers:{"Cache-Control":"no-store"}};
export async function POST(request:Request) {
  const settings=leadSettings();
  if (!settings || !validWebhookSecret(request.headers.get("x-tgb-form-secret"),settings.secret)) return Response.json({sent:false},{...options,status:403});
  try {
    const content=await request.text();
    if(content.length>4000) return Response.json({sent:false},{...options,status:400});
    const event=leadEvent(JSON.parse(content),settings);
    if(!event) return Response.json({sent:false},{...options,status:400});
    return Response.json({sent:await sendLead(event,settings)},options);
  }catch{return Response.json({sent:false},{...options,status:502});}
}
