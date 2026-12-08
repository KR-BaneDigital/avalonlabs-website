import {authenticateNotice,parseNotice,deliverNotice} from '@/lib/operational-notifications';
export const runtime='nodejs';
export const maxDuration=30;
export async function POST(request:Request){
  if(process.env.VERCEL_ENV!=='production'||!process.env.NOTIFICATION_BRIDGE_SECRET)return new Response(null,{status:503});
  if(!request.headers.get('content-type')?.startsWith('application/json'))return new Response(null,{status:415});
  const reader=request.body?.getReader();if(!reader)return new Response(null,{status:400});
  const chunks:Uint8Array[]=[];let size=0;
  while(true){const part=await reader.read();if(part.done)break;size+=part.value.length;if(size>1024){await reader.cancel();return new Response(null,{status:413});}chunks.push(part.value);}
  const raw=Buffer.concat(chunks).toString('utf8');
  if(!authenticateNotice(raw,request.headers.get('x-avalon-timestamp'),request.headers.get('x-avalon-signature'),process.env.NOTIFICATION_BRIDGE_SECRET))return new Response(null,{status:401});
  let p;try{p=parseNotice(JSON.parse(raw));}catch{return new Response(null,{status:400});}
  if(!p)return new Response(null,{status:400});
  try{return Response.json({id:await deliverNotice(p)},{headers:{'Cache-Control':'no-store'}});}catch{return Response.json({error:'Notification unavailable.'},{status:503});}
}
