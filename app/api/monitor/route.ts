import { PORTAL_ORIGIN } from '@/lib/portal';
import {createHash,timingSafeEqual} from 'node:crypto';
import {deliverNotice} from '@/lib/operational-notifications';
export const runtime='nodejs';
export const maxDuration=30;
export async function GET(request:Request){
  const secret=process.env.CRON_SECRET;
  if(process.env.VERCEL_ENV!=='production'||!secret||secret.length<43)return new Response(null,{status:503});
  const expected=Buffer.from(`Bearer ${secret}`),provided=Buffer.from(request.headers.get('authorization')??'');
  if(expected.length!==provided.length||!timingSafeEqual(expected,provided))return new Response(null,{status:401});
  let healthy=false;
  try{const r=await fetch(`${PORTAL_ORIGIN}/api/health`,{cache:'no-store',redirect:'error',signal:AbortSignal.timeout(10000)});healthy=r.ok&&(await r.json()).status==='ok';}catch{/* Send a minimal operational notice, never raw errors. */}
  if(!healthy){
    const day=new Date().toISOString().slice(0,10);const h=createHash('sha256').update(`portal-health:${day}`).digest('hex');
    const id=`${h.slice(0,8)}-${h.slice(8,12)}-${h.slice(12,16)}-${h.slice(16,20)}-${h.slice(20,32)}`;
    try{await deliverNotice({id,kind:'security_alert',code:'service_unavailable',reference:'portal-health'});}catch{return Response.json({ok:false,alert:'failed'},{status:503});}
  }
  return Response.json({ok:healthy},{headers:{'Cache-Control':'no-store'}});
}
