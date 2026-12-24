import { createClient } from 'npm:@supabase/supabase-js@2';
const headers = {
  'Access-Control-Allow-Origin': 'https://hichemaissa.github.io',
  'Access-Control-Allow-Headers': 'authorization, apikey, content-type, x-client-info',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Cache-Control':'no-store'
};
Deno.serve(async (req: Request) => {
  if(req.method==='OPTIONS') return new Response(null,{headers,status:204});
  const reply=(code:string,status=200)=>Response.json({code},{headers,status});
  if(req.method!=='POST') return reply('method',405);
  const token=req.headers.get('Authorization')?.match(/^Bearer (\S+)$/i)?.[1];
  if(!token) return reply('login',401);
  let created=false;
  try {
    const db=createClient(Deno.env.get('SUPABASE_URL')!,Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
      {auth:{persistSession:false,autoRefreshToken:false}});
    const {data:{user},error}=await db.auth.getUser(token);
    if(error||!user) return reply('login',401);
    if(user.app_metadata?.role!=='super_admin') return reply('forbidden',403);
    const input=await req.json().catch(()=>null);
    const name=typeof input?.name==='string'?input.name.trim():'';
    const email=typeof input?.email==='string'?input.email.trim():'';
    const password=input?.password;
    if(!name||name.length>80||email.length>254||!/^\S+@[^@\s]+\.[^@\s]+$/.test(email)
      ||typeof password!=='string'||password.trim().length<10||new TextEncoder().encode(password).length>72)
      return reply('invalid',400);
    const result=await db.auth.admin.createUser({email,password,email_confirm:true,user_metadata:{display_name:name}});
    if(result.error||!result.data.user){
      const reason=result.error?.code;
      if(reason==='email_exists'||reason==='user_already_exists') return reply('duplicate',409);
      return reply(reason==='weak_password'?'weak':'failed',422);
    }
    created=true;
    const profile=await db.from('profiles').update({display_name:name}).eq('id',result.data.user.id).select('id').single();
    return reply(profile.error?'unnamed':'created');
  }catch{return created?reply('unnamed'):reply('failed',500)}
});