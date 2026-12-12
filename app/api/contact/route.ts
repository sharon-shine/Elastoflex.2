import { randomUUID } from 'node:crypto';
import { mkdir, appendFile } from 'node:fs/promises';
import path from 'node:path';
import { products } from '../../../lib/catalog';

export const runtime = 'nodejs';
export async function POST(request: Request) {
  const raw = await request.text();
  if (Buffer.byteLength(raw) > 8000) return Response.json({error:'Your message is too long.'},{status:413});
  let payload: Record<string,unknown>;
  try { payload = JSON.parse(raw); } catch { return Response.json({error:'Please submit a valid enquiry.'},{status:400}); }
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) return Response.json({error:'Please submit a valid enquiry.'},{status:400});
  const field = (key:string) => typeof payload[key] === 'string' ? (payload[key] as string).trim() : '';
  const name=field('name'), email=field('email'), subject=field('subject'), product=field('product'), message=field('message');
  if (name.length<2 || name.length>100 || email.length>150 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !['Choosing a mattress','Delivery & orders','Returns & warranty','Something else'].includes(subject) || message.length<10 || message.length>3000 || (product && !products.some(item=>item.id===product))) return Response.json({error:'Please check your name, email, topic and message, then try again.'},{status:400});
  const reference = randomUUID();
  try {
    const directory = path.join(process.cwd(),'.data');
    await mkdir(directory,{recursive:true});
    await appendFile(path.join(directory,'contact-inquiries.jsonl'),JSON.stringify({reference,createdAt:new Date().toISOString(),name,email,subject,product,message})+'\n',{encoding:'utf8',mode:0o600});
    return Response.json({reference},{status:201});
  } catch { return Response.json({error:'Your enquiry could not be saved. Please try again later.'},{status:503}); }
}
