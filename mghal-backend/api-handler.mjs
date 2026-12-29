import { handleAdminReports } from "./admin-reports.mjs";
import { handleAdminMedia } from "./admin-media.mjs";
import { handleAdminRecords } from "./admin-records.mjs";
import { handlePublicEndpoints } from "./public-endpoints.mjs";

export function safeIdentityReturnPath(siteUrl, returnPath) {
 const base = new URL(siteUrl);
 const candidate = typeof returnPath === "string" &&
  returnPath.startsWith("/") &&
  !returnPath.startsWith("//") &&
  !returnPath.includes("\\") &&
  returnPath.length <= 500
  ? returnPath
  : "/";
 const target = new URL(candidate, base);
 if (target.origin !== base.origin) return "/";
 return target.pathname + target.search + target.hash;
}

const RATE_LIMIT_CLEANUP_STATE = Symbol.for("mghal.rate-limit-cleanup");
const RATE_LIMIT_CLEANUP_INTERVAL_MS = 5 * 60 * 1000;
const RATE_LIMIT_RETENTION_MS = 10 * 60 * 1000;
const RATE_LIMIT_CLEANUP_BATCH_SIZE = 1000;

export async function cleanupExpiredRateLimitKeys(DB, now = Date.now(), state) {
 const cleanupState = state ?? (globalThis[RATE_LIMIT_CLEANUP_STATE] ??= { lastRunAt: 0 });
 if (now - cleanupState.lastRunAt < RATE_LIMIT_CLEANUP_INTERVAL_MS) return 0;

 cleanupState.lastRunAt = now;
 const cutoff = new Date(now - RATE_LIMIT_RETENTION_MS).toISOString();
 const result = await DB.prepare(
  "DELETE FROM site_settings WHERE key IN (SELECT key FROM site_settings WHERE key LIKE 'rl:%' AND updated_at < ? ORDER BY updated_at LIMIT " + RATE_LIMIT_CLEANUP_BATCH_SIZE + ")"
 ).bind(cutoff).run();

 return Number(result?.meta?.changes ?? 0);
}

export default {
 async fetch(request, env) {
  const url = new URL(request.url), path = url.pathname, method = request.method;
  const allowed = (env.ALLOWED_ORIGINS || "https://mghalaosimi-web.vercel.app").split(",").map(value => value.trim()).filter(Boolean);
  const origin = request.headers.get("Origin") || "";
  const headers = new Headers({"Vary":"Origin","Access-Control-Allow-Methods":"GET,POST,PATCH,DELETE,OPTIONS","Access-Control-Allow-Headers":"Content-Type,Authorization,X-Visitor-Token","X-Content-Type-Options":"nosniff","X-Frame-Options":"DENY","Referrer-Policy":"strict-origin-when-cross-origin","Cache-Control":"no-store"});
  const previewOrigin = env.VERCEL_ENV === "preview" && typeof env.VERCEL_URL === "string" && origin === `https://${env.VERCEL_URL}`;
  if (allowed.includes(origin)||previewOrigin) headers.set("Access-Control-Allow-Origin",origin);
  const out=(data,status=200)=>Response.json(data,{status,headers});
  const fail=(status,code,message)=>out({error:{code,message}},status);
  const q=(sql,...params)=>env.DB.prepare(sql).bind(...params);
  q.batch=(statements)=>env.DB.batch(statements);
  const hash=async value=>{const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(value));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("")};
  const constantTimeEqual=(a,b)=>{if(typeof a!=="string"||typeof b!=="string"||a.length!==b.length)return false;let difference=0;for(let i=0;i<a.length;i++)difference|=a.charCodeAt(i)^b.charCodeAt(i);return difference===0};
  const json=async()=>{try{return await request.json()}catch{return null}};
  const token=()=>[...crypto.getRandomValues(new Uint8Array(32))].map(x=>x.toString(16).padStart(2,"0")).join("");
  const validVisitorToken=value=>typeof value==="string"&&value.length>=32&&value.length<=128;
  const base64url=bytes=>btoa(String.fromCharCode(...bytes)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
  const randomBytes=n=>crypto.getRandomValues(new Uint8Array(n));
  const followerByHash=async key=>{
   const direct=await q("SELECT id,status,display_name,consent_at FROM followers WHERE email_hash=? LIMIT 1",key).first();
   if(direct)return direct;
   return q("SELECT f.id,f.status,f.display_name,f.consent_at FROM follower_identity_sessions s JOIN followers f ON f.id=s.follower_id WHERE s.visitor_hash=? LIMIT 1",key).first();
  };
  const followerForVisitor=async visitorToken=>validVisitorToken(visitorToken)?followerByHash("visitor:"+await hash(visitorToken)):null;
  const identityRedirect=(siteUrl,returnPath,status)=>{
   const base=new URL(siteUrl),target=new URL(safeIdentityReturnPath(siteUrl,returnPath),base);
   target.searchParams.set("identity",status);
   return Response.redirect(target.toString(),302);
  };
  const actor=async()=>{const raw=request.headers.get("Authorization")||"",cookie=request.headers.get("Cookie")||"",cm=cookie.match(/(?:^|;\s*)mghal_admin_session=([^;]+)/);const t=raw.startsWith("Bearer ")?raw.slice(7):(cm?decodeURIComponent(cm[1]):"");if(!t||t.length>200)return null;return q("SELECT u.id,u.email FROM admin_sessions s JOIN admin_users u ON u.id=s.user_id WHERE s.token_hash=? AND s.revoked_at IS NULL AND s.expires_at>? AND u.status='active' LIMIT 1",await hash(t),new Date().toISOString()).first()};
  const diaryEditMatch=path.match(/^\/api\/diaries\/([0-9a-f-]{36})$/i);
  const diaryRevisionsMatch=path.match(/^\/api\/admin\/diaries\/([0-9a-f-]{36})\/revisions$/i);
  const diaryLifecycleMatch=path.match(/^\/api\/admin\/diaries\/([0-9a-f-]{36})\/(archive|restore)$/i);
  const admin=path.startsWith("/api/admin/")||(path==="/api/diaries"&&method==="POST")||(!!diaryEditMatch&&method==="PATCH");
  const setupRoute=path==="/api/admin/bootstrap/status"||path==="/api/admin/bootstrap"||path==="/api/admin/bootstrap/rotate"||path==="/api/admin/auth/login"||path==="/api/admin/auth/forgot-password"||path==="/api/admin/auth/reset-password";
  const resources={
   projects:{table:"projects",cols:["id","slug","name","name_ar","locale","short_description","short_description_ar","description","description_ar","status","repository_url","live_url","cover_media_id","started_at","completed_at","sort_order","is_published","created_at","updated_at"],fields:["slug","name","name_ar","locale","short_description","short_description_ar","description","description_ar","status","repository_url","live_url","cover_media_id","started_at","completed_at","sort_order","is_published"],permission:"content"},
   certificates:{table:"certificates",cols:["id","slug","title","issuer","category","credential_id","issued_at","expires_at","verification_url","image_media_id","pdf_media_id","qr_url","description","is_published","sort_order","created_at","updated_at"],fields:["slug","title","issuer","category","credential_id","issued_at","expires_at","verification_url","image_media_id","pdf_media_id","qr_url","description","is_published","sort_order"],permission:"content"},
   articles:{table:"articles",cols:["id","slug","locale","title","excerpt","body","status","category_id","cover_media_id","seo_title","seo_description","canonical_url","scheduled_at","published_at","author_id","created_at","updated_at"],fields:["slug","locale","title","excerpt","body","status","category_id","cover_media_id","seo_title","seo_description","canonical_url","scheduled_at","published_at"],permission:"content"},
   skills:{table:"skills",cols:["id","name","locale","category","proficiency","sort_order","is_published"],fields:["name","locale","category","proficiency","sort_order","is_published"],permission:"content"},
   education:{table:"education",cols:["id","institution","degree","field_of_study","location","start_date","end_date","status","description","sort_order","is_published"],fields:["institution","degree","field_of_study","location","start_date","end_date","status","description","sort_order","is_published"],permission:"content"},
   achievements:{table:"achievements",cols:["id","slug","title","description","achieved_at","related_project_id","media_id","is_published","sort_order"],fields:["slug","title","description","achieved_at","related_project_id","media_id","is_published","sort_order"],permission:"content"},
   identity:{table:"identity_profiles",cols:["id","locale","full_name","professional_title","headline","biography","location","avatar_media_id","is_published","updated_at"],fields:["locale","full_name","professional_title","headline","biography","location","avatar_media_id","is_published"],permission:"content"},
   technologies:{table:"technologies",cols:["id","name","category","logo_url","website_url","is_published","archived"],fields:["name","category","logo_url","website_url","is_published","archived"],permission:"content"},
   organizations:{table:"organizations",cols:["id","slug","name_en","name_ar","tagline_en","tagline_ar","description_en","description_ar","mission_en","mission_ar","github_url","website_url","logo_url","contact_email","focus_en","focus_ar","public_repository_count","project_count","sort_order","is_published","created_at","updated_at"],fields:["slug","name_en","name_ar","tagline_en","tagline_ar","description_en","description_ar","mission_en","mission_ar","github_url","website_url","logo_url","contact_email","focus_en","focus_ar","sort_order","is_published"],permission:"content"},
   organization_repositories:{table:"organization_repositories",cols:["id","organization_id","repository_owner","repository_name","product_name_en","product_name_ar","repository_url","readme_url","category_en","category_ar","description_en","description_ar","status_en","status_ar","note_en","note_ar","default_branch","visibility","archived","stack_json","image_url","image_alt_en","linked_project_id","source_url","sort_order","is_published","updated_at"],fields:["organization_id","repository_owner","repository_name","product_name_en","product_name_ar","repository_url","readme_url","category_en","category_ar","description_en","description_ar","status_en","status_ar","note_en","note_ar","default_branch","visibility","archived","stack_json","image_url","image_alt_en","linked_project_id","source_url","sort_order","is_published"],permission:"content"},
   institutions:{table:"institutions",cols:["id","slug","kind","name_en","name_ar","description_en","description_ar","location_en","location_ar","website_url","github_url","ror_identifier","logo_url","sort_order","is_published","updated_at"],fields:["slug","kind","name_en","name_ar","description_en","description_ar","location_en","location_ar","website_url","github_url","ror_identifier","logo_url","sort_order","is_published"],permission:"content"},
   institution_people:{table:"institution_people",cols:["id","institution_id","person_name_en","person_name_ar","role_en","role_ar","relation_type","sort_order","is_published"],fields:["institution_id","person_name_en","person_name_ar","role_en","role_ar","relation_type","sort_order","is_published"],permission:"content"},
   institution_repositories:{table:"institution_repositories",cols:["id","institution_id","repository_owner","repository_name","product_name_en","product_name_ar","repository_url","readme_url","description_en","description_ar","stack_json","sort_order","is_published"],fields:["institution_id","repository_owner","repository_name","product_name_en","product_name_ar","repository_url","readme_url","description_en","description_ar","stack_json","sort_order","is_published"],permission:"content"},
   resume_sections:{table:"resume_sections",cols:["id","section_key","locale","title","subtitle","body","content_json","source_url","sort_order","is_published","updated_at"],fields:["section_key","locale","title","subtitle","body","content_json","source_url","sort_order","is_published"],permission:"content"},
   profile_links:{table:"profile_links",cols:["id","platform","label_en","label_ar","url","sort_order","is_published"],fields:["platform","label_en","label_ar","url","sort_order","is_published"],permission:"content"},
   learning_progress:{table:"learning_progress",cols:["id","name_ar","name_en","progress_percent","duration","difficulty","course_url","sort_order","is_published","updated_at"],fields:["name_ar","name_en","progress_percent","duration","difficulty","course_url","sort_order","is_published"],permission:"content"},
   credly_skill_wallet:{table:"credly_skill_wallet",cols:["id","name_en","name_ar","source_url","source_kind","sort_order","is_published"],fields:["name_en","name_ar","source_url","sort_order","is_published"],permission:"content"}
  };
  const notifyMutation=async(event)=>{if(typeof env.onContentMutated==="function"){try{await env.onContentMutated(event);}catch(err){console.warn("M.GH.AL post-commit invalidation hook failed",err?.message||"UNKNOWN");}}};
  const mapResourceInvalidationType=(name)=>({articles:"article",projects:"project",certificates:"credential",skills:"skill",organizations:"organization",organization_repositories:"organization",institutions:"organization",institution_people:"organization",institution_repositories:"organization",identity:"site-profile",resume_sections:"cv",profile_links:"cv",education:"cv",learning_progress:"cv",credly_skill_wallet:"skill",achievements:"project",technologies:"skill"}[name]||"project");
  const knownPublicExact=new Set(["/api/diaries","/api/public/project-follows","/api/public/auth/google/config","/api/public/auth/google/start","/api/public/auth/google/callback","/api/public/auth/google/status","/api/public/visitors","/api/public/followers/count","/api/public/followers/status","/api/public/followers/guest","/api/public/followers","/api/public/events","/api/public/articles","/api/public/comments","/api/public/site-reactions","/api/public/reactions","/api/public/contact-messages","/api/public/records","/api/public/timeline","/api/public/cv","/api/public/search"]);
  const publicCatalogSet=new Set(["identity","education","skills","technologies","projects","certificates","achievements","organizations","organization_repositories","institutions","institution_people","institution_repositories","resume_sections","profile_links","learning_progress","credly_skill_wallet"]);
  const isKnownApiRoute=(p)=>{
   if(p.startsWith("/api/admin/"))return true;
   if(knownPublicExact.has(p))return true;
   if(/^\/api\/diaries\/[^/]+(?:\/like)?$/.test(p))return true;
   if(/^\/api\/public\/projects\/[a-z0-9-]+\/follow$/.test(p))return true;
   if(/^\/api\/public\/articles\/[^/]+$/.test(p))return true;
   if(/^\/api\/public\/media\/[^/]+$/.test(p))return true;
   if(/^\/api\/public\/records\/[^/]+\/[^/]+$/.test(p))return true;
   if(/^\/api\/public\/surveys\/[^/]+(?:\/responses)?$/.test(p))return true;
   if(p.startsWith("/api/public/")){const parts=p.split("/");if(parts.length===4&&publicCatalogSet.has(parts[3]))return true;}
   return false;
  };
  if(method==="OPTIONS") return new Response(null,{status:204,headers});
  if(origin&&!allowed.includes(origin)&&!previewOrigin) return fail(403,"ORIGIN_DENIED","Origin is not allowed");
  if(path==="/health"&&method==="GET"){const r=await q("SELECT 1 AS ok").first();return out({status:r?.ok===1?"ok":"degraded",database:r?.ok===1?"connected":"unavailable"});}
  if(!path.startsWith("/api/")||!isKnownApiRoute(path))return fail(404,"NOT_FOUND","Route not found");
  const configuredRateLimit=Number(env.RATE_LIMIT_PER_MINUTE),rateLimit=Number.isSafeInteger(configuredRateLimit)&&configuredRateLimit>0?configuredRateLimit:120;
  const now=Date.now(),minute=Math.floor(now/60000),ip=request.headers.get("X-Client-IP")||"unknown",rateKey="rl:"+await hash(ip+":"+minute);
  try{
   const count=await q("INSERT INTO site_settings(key,value_json,updated_at) VALUES(?,?,?) ON CONFLICT(key) DO UPDATE SET value_json=CAST(CAST(site_settings.value_json AS INTEGER)+1 AS TEXT),updated_at=excluded.updated_at RETURNING value_json",rateKey,"1",new Date(now).toISOString()).first();
   try{await cleanupExpiredRateLimitKeys(env.DB,now);}catch(cleanupError){console.warn("M.GH.AL rate-limit cleanup failed",cleanupError?.code||"UNKNOWN");}
   if(Number(count?.value_json||0)>rateLimit)return fail(429,"RATE_LIMITED","Too many requests");
   if(path==="/api/admin/auth/login"&&method==="POST"){
    const loginWindow=Math.floor(now/(5*60*1000)),loginKey="rl:admin-login:"+await hash(ip+":"+loginWindow);
    const attempts=await q("INSERT INTO site_settings(key,value_json,updated_at) VALUES(?,?,?) ON CONFLICT(key) DO UPDATE SET value_json=CAST(CAST(site_settings.value_json AS INTEGER)+1 AS TEXT),updated_at=excluded.updated_at RETURNING value_json",loginKey,"1",new Date(now).toISOString()).first();
    if(Number(attempts?.value_json||0)>10)return fail(429,"LOGIN_RATE_LIMITED","Too many admin login attempts. Try again in five minutes.");
   }
  }catch{return fail(503,"RATE_LIMIT_UNAVAILABLE","Request protection is temporarily unavailable");}
  if(path==="/api/admin/bootstrap/status"&&method==="GET"){
   const [users,setup]=await Promise.all([q("SELECT COUNT(*) n FROM admin_users").first(),q("SELECT value_json FROM site_settings WHERE key='owner_bootstrap_hash'").first()]);
   const ownerExists=Number(users?.n||0)>0,secret=typeof env.OWNER_BOOTSTRAP_TOKEN==="string"?env.OWNER_BOOTSTRAP_TOKEN:"",secretHash=secret.length>=32?await hash(secret):null;
   const hashMatches=!!secretHash&&!!setup?.value_json&&constantTimeEqual(setup.value_json,secretHash);
   const rotationRequired=!ownerExists&&secret.length>0&&(secret.length<32||!hashMatches);
   return out({available:!ownerExists&&hashMatches,ownerExists,rotationRequired});
  }
  if(path==="/api/admin/bootstrap/rotate"&&method==="POST"){
   const secret=typeof env.OWNER_BOOTSTRAP_TOKEN==="string"?env.OWNER_BOOTSTRAP_TOKEN:"";
   if(secret.length<32)return fail(503,"BOOTSTRAP_ROTATION_NOT_CONFIGURED","Configure OWNER_BOOTSTRAP_TOKEN as a protected server-side secret with at least 32 characters");
   const authorization=request.headers.get("Authorization")||"",supplied=authorization.startsWith("Bearer ")?authorization.slice(7):"";
   if(supplied.length!==secret.length||!constantTimeEqual(supplied,secret))return fail(403,"BOOTSTRAP_ROTATION_UNAUTHORIZED","Bootstrap rotation authorization failed");
   const users=await q("SELECT COUNT(*) n FROM admin_users").first();
   if(Number(users?.n||0)>0)return fail(409,"BOOTSTRAP_ALREADY_USED","Owner bootstrap cannot be rotated after an admin account exists");
   const tokenHash=await hash(secret);
   const result=await q("INSERT INTO site_settings(key,value_json) SELECT 'owner_bootstrap_hash',? WHERE (SELECT COUNT(*) FROM admin_users)=0 ON CONFLICT(key) DO UPDATE SET value_json=excluded.value_json",tokenHash).run();
   if(Number(result?.meta?.changes||0)!==1)return fail(409,"BOOTSTRAP_ROTATION_CONFLICT","Owner setup changed during token rotation; retry after checking bootstrap status");
   return out({success:true,message:"One-time bootstrap token rotated. Use the configured token to create the first owner."});
  }
  if(path==="/api/admin/bootstrap"&&method==="POST"){
   const b=await json();if(!b||Object.keys(b).some(key=>!["token","email","password","displayName"].includes(key))||typeof b.token!=="string"||typeof b.email!=="string"||typeof b.password!=="string"||typeof b.displayName!=="string"||b.password.length<12||b.password.length>200||! /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b.email)||b.displayName.trim().length<2||b.displayName.length>120)return fail(400,"VALIDATION_ERROR","Provide a valid email, display name and password of at least 12 characters");
   const users=await q("SELECT COUNT(*) n FROM admin_users").first();if(Number(users?.n||0)>0)return fail(409,"BOOTSTRAP_ALREADY_USED","Owner bootstrap has already been completed");
   const bootstrapSecret=typeof env.OWNER_BOOTSTRAP_TOKEN==="string"?env.OWNER_BOOTSTRAP_TOKEN:"";if(bootstrapSecret.length<32)return fail(503,"BOOTSTRAP_NOT_CONFIGURED","First-owner bootstrap is disabled until OWNER_BOOTSTRAP_TOKEN is configured as a server-side secret with at least 32 characters");
   if(b.token.length!==bootstrapSecret.length||!constantTimeEqual(b.token,bootstrapSecret))return fail(403,"BOOTSTRAP_TOKEN_INVALID","Bootstrap token is invalid or expired");
   const configured=await q("SELECT value_json FROM site_settings WHERE key='owner_bootstrap_hash'").first(),expectedHash=await hash(bootstrapSecret);
   if(!configured?.value_json||!constantTimeEqual(configured.value_json,expectedHash))return fail(409,"BOOTSTRAP_ROTATION_REQUIRED","The stored bootstrap hash does not match the server-side secret. Complete the protected rotation step first.");
   const supplied=await hash(b.token);if(!constantTimeEqual(supplied,configured.value_json))return fail(403,"BOOTSTRAP_TOKEN_INVALID","Bootstrap token is invalid or expired");
   const salt=crypto.getRandomValues(new Uint8Array(16)),key=await crypto.subtle.importKey("raw",new TextEncoder().encode(b.password),"PBKDF2",false,["deriveBits"]),bits=await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt,iterations:210000},key,256),b64=x=>btoa(String.fromCharCode(...x));
   const passwordHash="pbkdf2-sha256$210000$"+b64(salt)+"$"+b64(new Uint8Array(bits)),id=crypto.randomUUID(),email=b.email.trim().toLowerCase();
   const batch=await env.DB.batch([
    q("SELECT pg_advisory_xact_lock(hashtext('mghal'), hashtext('owner-bootstrap'))"),
    q("INSERT INTO admin_users(id,email,password_hash,display_name,status) SELECT ?,?,?,?,'active' WHERE (SELECT COUNT(*) FROM admin_users)=0 AND (SELECT value_json FROM site_settings WHERE key='owner_bootstrap_hash')=?",id,email,passwordHash,b.displayName.trim(),supplied),
    q("INSERT INTO admin_user_roles(user_id,role_id) SELECT ?,id FROM roles WHERE name='owner' AND EXISTS(SELECT 1 FROM admin_users WHERE id=?)",id,id),
    q("DELETE FROM site_settings WHERE key='owner_bootstrap_hash' AND EXISTS(SELECT 1 FROM admin_users WHERE id=?)",id)
   ]);
   if(Number(batch?.[1]?.meta?.changes||0)!==1)return fail(409,"BOOTSTRAP_ALREADY_USED","Owner setup has already been completed or token expired");
   return out({success:true,message:"Owner account created. Sign in now."},201);
  }
  if(path==="/api/admin/auth/login"&&method==="POST"){
   const b=await json();if(!b||Object.keys(b).some(key=>!["email","password"].includes(key))||typeof b.email!=="string"||typeof b.password!=="string"||b.password.length<12)return fail(400,"VALIDATION_ERROR","Invalid login payload");
   const u=await q("SELECT id,email,password_hash,status FROM admin_users WHERE email=? COLLATE NOCASE LIMIT 1",b.email.trim()).first();if(!u||u.status!=="active")return fail(401,"INVALID_CREDENTIALS","Invalid credentials");
   const [kind,n,salt,expected]=(u.password_hash||"").split("$");if(kind!=="pbkdf2-sha256"||!salt||!expected)return fail(401,"INVALID_CREDENTIALS","Invalid credentials");
   const key=await crypto.subtle.importKey("raw",new TextEncoder().encode(b.password),"PBKDF2",false,["deriveBits"]);
   const bits=await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:Uint8Array.from(atob(salt),c=>c.charCodeAt(0)),iterations:Number(n)},key,256);
   const actual=btoa(String.fromCharCode(...new Uint8Array(bits)));if(!constantTimeEqual(actual,expected))return fail(401,"INVALID_CREDENTIALS","Invalid credentials");
   const t=token(),expires=new Date(Date.now()+28800000).toISOString(),ip=request.headers.get("X-Client-IP")||"unknown",ipHash=await hash(ip),userAgent=(request.headers.get("User-Agent")||"").slice(0,300)||null;await q("INSERT INTO admin_sessions(id,user_id,token_hash,expires_at,ip_hash,user_agent) VALUES(?,?,?,?,?,?)",crypto.randomUUID(),u.id,await hash(t),expires,ipHash,userAgent).run();await q("UPDATE admin_users SET last_login_at=?,updated_at=? WHERE id=?",new Date().toISOString(),new Date().toISOString(),u.id).run();return out({token:t,expiresAt:expires,user:{id:u.id,email:u.email}});
  }
  if(path==="/api/admin/auth/forgot-password"&&method==="POST"){
   const b=await json(),email=typeof b?.email==="string"?b.email.trim().toLowerCase():"";
   if(!email)return fail(400,"VALIDATION_ERROR","Provide your admin email address");
   const u=await q("SELECT id,email,status FROM admin_users WHERE email=? COLLATE NOCASE LIMIT 1",email).first();
   if(!u||u.status!=="active")return out({success:true,sent:false,message:"إذا كان البريد مسجلاً، استخدم الدخول عبر Google أو تحقق من إعداد البريد."});
   const resetToken=base64url(randomBytes(18)),expires=new Date(Date.now()+900000).toISOString();
   await q("INSERT INTO site_settings(key,value_json,updated_at) VALUES(?,?,?) ON CONFLICT(key) DO UPDATE SET value_json=excluded.value_json,updated_at=excluded.updated_at","admin_reset:"+u.id,JSON.stringify({hash:await hash(resetToken),expiresAt:expires}),new Date().toISOString()).run();
   if(env.RESEND_API_KEY){
    await fetch("https://api.resend.com/emails",{method:"POST",headers:{Authorization:"Bearer "+env.RESEND_API_KEY,"Content-Type":"application/json"},body:JSON.stringify({from:env.RESEND_FROM||"M.GH.AL Admin <onboarding@resend.dev>",to:[u.email],subject:"رمز استعادة بوابة الإدارة — M.GH.AL",text:"رمز إعادة تعيين كلمة المرور (صالح 15 دقيقة):\n"+resetToken})});
    return out({success:true,sent:true,message:"تم إرسال رمز التحقق إلى بريدك الإلكتروني."});
   }
   return out({success:true,sent:false,message:"خدمة البريد التلقائي غير مربوطة بعد؛ يمكنك الدخول فوراً بضغطة واحدة عبر زر (المتابعة باستخدام Google)."});
  }
  if(path==="/api/admin/auth/reset-password"&&method==="POST"){
   const b=await json();if(!b||typeof b.email!=="string"||typeof b.token!=="string"||typeof b.password!=="string"||b.password.length<12)return fail(400,"VALIDATION_ERROR","Invalid reset payload");
   const u=await q("SELECT id,email,status FROM admin_users WHERE email=? COLLATE NOCASE LIMIT 1",b.email.trim()).first();
   if(!u||u.status!=="active")return fail(401,"INVALID_CREDENTIALS","Invalid reset request");
   const row=await q("SELECT value_json FROM site_settings WHERE key=? LIMIT 1","admin_reset:"+u.id).first();
   let saved=null;try{saved=row?JSON.parse(row.value_json):null}catch{}
   if(!saved||!saved.hash||!saved.expiresAt||saved.expiresAt<=new Date().toISOString()||(await hash(b.token.trim()))!==saved.hash)return fail(401,"INVALID_TOKEN","رمز التحقق غير صحيح أو منتهي الصلاحية");
   const salt=randomBytes(16),saltB64=btoa(String.fromCharCode(...salt)),key=await crypto.subtle.importKey("raw",new TextEncoder().encode(b.password),"PBKDF2",false,["deriveBits"]);
   const bits=await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt,iterations:100000},key,256),hashB64=btoa(String.fromCharCode(...new Uint8Array(bits)));
   await q("UPDATE admin_users SET password_hash=?,updated_at=? WHERE id=?",`pbkdf2-sha256$100000$${saltB64}$${hashB64}`,new Date().toISOString(),u.id).run();
   await q("DELETE FROM site_settings WHERE key=?","admin_reset:"+u.id).run();
   return out({success:true,message:"تم تحديث كلمة المرور بنجاح. يمكنك تسجيل الدخول الآن."});
  }
  let current=null;if(admin&&!setupRoute){current=await actor();if(!current)return fail(401,"UNAUTHENTICATED","Authentication required");}
  const can=async code=>!!(await q("SELECT 1 FROM admin_user_roles ur JOIN role_permissions rp ON rp.role_id=ur.role_id JOIN permissions p ON p.id=rp.permission_id WHERE ur.user_id=? AND p.code=? LIMIT 1",current?.id||"",code).first());
  const adminRecordsResponse=await handleAdminRecords({path,method,url,request,current,can,q,out,fail,notifyMutation});
  if(adminRecordsResponse)return adminRecordsResponse;
  const adminMediaResponse=await handleAdminMedia({path,method,request,current,can,q,out,fail,headers,env,notifyMutation});
  if(adminMediaResponse)return adminMediaResponse;
  const adminReportsResponse=await handleAdminReports({path,method,url,current,can,q,headers,fail});
  if(adminReportsResponse)return adminReportsResponse;
  const publicEndpointResponse=await handlePublicEndpoints({path,method,url,request,q,out,fail,hash});
  if(publicEndpointResponse)return publicEndpointResponse;

   const projectFollowMatch=path.match(/^\/api\/public\/projects\/([a-z0-9-]+)\/follow$/);
   if(projectFollowMatch&&(method==="POST"||method==="DELETE")){
    const b=await json();
    if(!b||!validVisitorToken(b.visitorToken)||Object.keys(b).some(key=>key!=="visitorToken"))return fail(400,"VALIDATION_ERROR","A valid visitor session is required");
    const f=await followerForVisitor(b.visitorToken);
    if(!f||f.status==="blocked")return fail(401,"VISITOR_SESSION_REQUIRED","Register a visitor session before following projects");
    const projectSlug=projectFollowMatch[1];
    if(method==="POST"){await env.DB.query("INSERT INTO follower_project_follows(follower_id,project_slug) VALUES($1,$2) ON CONFLICT(follower_id,project_slug) DO NOTHING",[f.id,projectSlug]);return out({success:true,following:true,projectSlug});}
    await env.DB.query("DELETE FROM follower_project_follows WHERE follower_id=$1 AND project_slug=$2",[f.id,projectSlug]);
    return out({success:true,following:false,projectSlug});
   }
   if(path==="/api/public/project-follows"&&method==="GET"){
    const visitorToken=url.searchParams.get("visitorToken")||request.headers.get("X-Visitor-Token")||"";
    if(!validVisitorToken(visitorToken))return out({data:[]});
    const f=await followerForVisitor(visitorToken);if(!f||f.status==="blocked")return out({data:[]});
    const result=await env.DB.query('SELECT project_slug AS "projectSlug" FROM follower_project_follows WHERE follower_id=$1 ORDER BY created_at DESC',[f.id]);
    return out({data:result.rows.map(row=>row.projectSlug)});
   }
  if(path==="/api/admin/diaries"&&method==="GET"){
   if(!current)return fail(401,"UNAUTHENTICATED","Authentication required");
   if(!(await can("content.read")))return fail(403,"FORBIDDEN","Missing content.read permission");
   const allowedTags=["يوميات","تطوير","مشاريع"],requestedTag=url.searchParams.get("tag")||"";
   const requestedStatus=url.searchParams.get("status")||"all",requestedSort=url.searchParams.get("sort")||"newest";
   if(requestedTag&&!allowedTags.includes(requestedTag))return fail(400,"VALIDATION_ERROR","Invalid diary tag");
   if(!["all","published","archived"].includes(requestedStatus))return fail(400,"VALIDATION_ERROR","Invalid diary status");
   const orderBy=requestedSort==="newest"?"created_at DESC,id DESC":requestedSort==="oldest"?"created_at ASC,id ASC":requestedSort==="title"?"title ASC,created_at DESC":null;
   if(!orderBy)return fail(400,"VALIDATION_ERROR","Invalid diary sort order");
   const rawLimit=Number(url.searchParams.get("limit")||50),limit=Number.isFinite(rawLimit)?Math.max(1,Math.min(100,Math.trunc(rawLimit))):50;
   const query=String(url.searchParams.get("q")||"").trim().slice(0,120),params=[],filters=[];
   if(requestedTag){params.push(requestedTag);filters.push("tag=$"+params.length);}
   if(query){params.push("%"+query+"%");const p="$"+params.length;filters.push("(title ILIKE "+p+" OR slug ILIKE "+p+" OR body ILIKE "+p+")");}
   const archivedExpr="COALESCE((SELECT action FROM audit_logs WHERE resource_type='daily_posts' AND resource_id=daily_posts.id AND action IN ('archive','restore') ORDER BY created_at DESC,id DESC LIMIT 1),'restore')='archive'";
   if(requestedStatus==="archived")filters.push(archivedExpr);
   if(requestedStatus==="published")filters.push("NOT ("+archivedExpr+")");
   const where=filters.length?" WHERE "+filters.join(" AND "):"";
   params.push(limit);
   const result=await env.DB.query(
    `SELECT id,slug,title,body,tag,location,image_url AS "imageUrl",is_story AS "isStory",likes_count AS "likesCount",created_at AS "createdAt",media_type AS "mediaType",is_reel AS "isReel",project_url AS "projectUrl",project_slug AS "projectSlug",${archivedExpr} AS "isArchived" FROM daily_posts${where} ORDER BY ${orderBy} LIMIT $${params.length}`,
    params
   );
   return out({data:result.rows,total:result.rows.length});
  }
  if(path==="/api/diaries"&&method==="GET"){
   const requestedTag=url.searchParams.get("tag"),allowedTags=["يوميات","تطوير","مشاريع"];
   if(requestedTag&&!allowedTags.includes(requestedTag))return fail(400,"VALIDATION_ERROR","Invalid diary tag");
   const rawLimit=Number(url.searchParams.get("limit")||20),limit=Number.isFinite(rawLimit)?Math.max(1,Math.min(50,Math.trunc(rawLimit))):20;
   const params=requestedTag?[requestedTag,limit]:[limit];
   const columns='daily_posts.id,daily_posts.slug,daily_posts.title,daily_posts.body,daily_posts.tag,daily_posts.location,daily_posts.image_url AS "imageUrl",daily_posts.is_story AS "isStory",daily_posts.likes_count AS "likesCount",daily_posts.created_at AS "createdAt",daily_posts.media_type AS "mediaType",daily_posts.is_reel AS "isReel",daily_posts.project_url AS "projectUrl",daily_posts.project_slug AS "projectSlug"';
   const latestAuditJoin="LEFT JOIN (SELECT DISTINCT ON (resource_id) resource_id, action FROM audit_logs WHERE resource_type='daily_posts' AND action IN ('archive','restore') ORDER BY resource_id, created_at DESC, id DESC) latest_audit ON latest_audit.resource_id=daily_posts.id";
   const activeFilter="COALESCE(latest_audit.action,'restore') <> 'archive'";
   const sql=requestedTag
    ?`SELECT ${columns} FROM daily_posts ${latestAuditJoin} WHERE daily_posts.tag=$1 AND ${activeFilter} ORDER BY daily_posts.created_at DESC LIMIT $2`
    :`SELECT ${columns} FROM daily_posts ${latestAuditJoin} WHERE ${activeFilter} ORDER BY daily_posts.created_at DESC LIMIT $1`;
   const result=await env.DB.query(sql,params);
   return out({data:result.rows,total:result.rows.length});
  }
if(path==="/api/diaries"&&method==="POST"){
   if(!current)return fail(401,"UNAUTHENTICATED","Authentication required");
   if(!(await can("content.write")))return fail(403,"FORBIDDEN","Missing content.write permission");
   const b=await json(),allowedKeys=["slug","title","body","tag","location","imageUrl","isStory","mediaType","isReel","projectUrl","projectSlug"];
   if(!b||typeof b!=="object"||Array.isArray(b)||Object.keys(b).some(key=>!allowedKeys.includes(key)))return fail(400,"VALIDATION_ERROR","Invalid diary payload");
   const slug=typeof b.slug==="string"?b.slug.trim().toLowerCase():"";
   const title=typeof b.title==="string"?b.title.trim():"";
   const body=typeof b.body==="string"?b.body.trim():"";
   const tag=typeof b.tag==="string"?b.tag:"";
   const location=typeof b.location==="string"?b.location.trim():"";
   const imageUrl=typeof b.imageUrl==="string"?b.imageUrl.trim():"";
   const isStory=b.isStory===true;
   const mediaType=b.mediaType==="video"?"video":"image";
   const isReel=b.isReel===true;
   const projectUrl=typeof b.projectUrl==="string"?b.projectUrl.trim():"";
    const projectSlug=typeof b.projectSlug==="string"?b.projectSlug.trim().toLowerCase():(projectUrl.match(/^\/projects\/([a-z0-9-]+)(?:\/|$)/)?.[1]||"");
   if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)||slug.length>100||title.length<2||title.length>160||body.length<1||body.length>8000||!["يوميات","تطوير","مشاريع"].includes(tag)||location.length>160||typeof b.isStory!=="boolean"||(b.mediaType!==undefined&&!["image","video"].includes(b.mediaType))||(b.isReel!==undefined&&typeof b.isReel!=="boolean"))return fail(400,"VALIDATION_ERROR","Check slug, title, body, tag, location and media fields");
   if(imageUrl&&(!imageUrl.startsWith("/")||imageUrl.startsWith("//")||imageUrl.includes("\\")||imageUrl.length>500))return fail(400,"VALIDATION_ERROR","Media URL must be a same-site absolute path");
   if(projectUrl&&(!projectUrl.startsWith("/")||projectUrl.startsWith("//")||projectUrl.includes("\\")||projectUrl.length>300))return fail(400,"VALIDATION_ERROR","Project URL must be a same-site absolute path");
    if(projectSlug&&!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(projectSlug))return fail(400,"VALIDATION_ERROR","Invalid project slug");
   const duplicate=await env.DB.query("SELECT 1 FROM daily_posts WHERE slug=$1 LIMIT 1",[slug]);
   if(duplicate.rows.length)return fail(409,"SLUG_EXISTS","A diary with this slug already exists");
   const id=crypto.randomUUID();
   const result=await env.DB.query(
    'WITH created AS (INSERT INTO daily_posts(id,slug,title,body,tag,location,image_url,is_story,media_type,is_reel,project_url,project_slug) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12) RETURNING id,slug,title,body,tag,location,image_url,is_story,likes_count,created_at,media_type,is_reel,project_url,project_slug), audited AS (INSERT INTO audit_logs(id,actor_user_id,action,resource_type,resource_id,after_json,created_at) SELECT $13,$14,\'create\',\'daily_posts\',created.id,to_jsonb(created)::text,to_char(clock_timestamp() AT TIME ZONE \'UTC\',\'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"\') FROM created RETURNING id) SELECT id,slug,title,body,tag,location,image_url AS "imageUrl",is_story AS "isStory",likes_count AS "likesCount",created_at AS "createdAt",media_type AS "mediaType",is_reel AS "isReel",project_url AS "projectUrl",project_slug AS "projectSlug" FROM created',
    [id,slug,title,body,tag,location||null,imageUrl||null,isStory,mediaType,isReel,projectUrl||null,projectSlug||null,crypto.randomUUID(),current.id]
   );
   await notifyMutation({action:"create",resourceType:"diary",id,slug,locales:["ar"]});
   return out(result.rows[0],201);
  }
  if(diaryEditMatch&&method==="PATCH"){
   if(!current)return fail(401,"UNAUTHENTICATED","Authentication required");
   if(!(await can("content.write")))return fail(403,"FORBIDDEN","Missing content.write permission");
   const b=await json(),allowedKeys=["title","body","tag","location","imageUrl","isStory","mediaType","isReel","projectUrl"];
   if(!b||typeof b!=="object"||Array.isArray(b)||Object.keys(b).some(key=>!allowedKeys.includes(key)))return fail(400,"VALIDATION_ERROR","Invalid diary update payload");
   const title=typeof b.title==="string"?b.title.trim():"",body=typeof b.body==="string"?b.body.trim():"",tag=typeof b.tag==="string"?b.tag:"";
   const location=typeof b.location==="string"?b.location.trim():"",imageUrl=typeof b.imageUrl==="string"?b.imageUrl.trim():"";
   const isStory=b.isStory===true,mediaType=b.mediaType==="video"?"video":"image",isReel=b.isReel===true;
   const projectUrl=typeof b.projectUrl==="string"?b.projectUrl.trim():"",projectSlug=projectUrl.match(/^\/projects\/([a-z0-9-]+)(?:\/|$)/)?.[1]||"";
   if(title.length<2||title.length>160||body.length<1||body.length>8000||!["يوميات","تطوير","مشاريع"].includes(tag)||location.length>160||typeof b.isStory!=="boolean"||(b.mediaType!==undefined&& !["image","video"].includes(b.mediaType))||(b.isReel!==undefined&&typeof b.isReel!=="boolean"))return fail(400,"VALIDATION_ERROR","Check title, body, tag, location and media fields");
   if(imageUrl&&(!imageUrl.startsWith("/")||imageUrl.startsWith("//")||imageUrl.includes("\\")||imageUrl.length>500))return fail(400,"VALIDATION_ERROR","Media URL must be a same-site absolute path");
   if(projectUrl&&(!projectUrl.startsWith("/")||projectUrl.startsWith("//")||projectUrl.includes("\\")||projectUrl.length>300))return fail(400,"VALIDATION_ERROR","Project URL must be a same-site absolute path");
   const result=await env.DB.query(
    'WITH before AS (SELECT id,slug,title,body,tag,location,image_url,is_story,likes_count,created_at,media_type,is_reel,project_url,project_slug FROM daily_posts WHERE id=$11 FOR UPDATE), updated AS (UPDATE daily_posts d SET title=$1,body=$2,tag=$3,location=$4,image_url=$5,is_story=$6,media_type=$7,is_reel=$8,project_url=$9,project_slug=$10 FROM before b WHERE d.id=b.id RETURNING d.id,d.slug,d.title,d.body,d.tag,d.location,d.image_url,d.is_story,d.likes_count,d.created_at,d.media_type,d.is_reel,d.project_url,d.project_slug), audited AS (INSERT INTO audit_logs(id,actor_user_id,action,resource_type,resource_id,before_json,after_json,created_at) SELECT $12,$13,\'update\',\'daily_posts\',u.id,to_jsonb(b)::text,to_jsonb(u)::text,to_char(clock_timestamp() AT TIME ZONE \'UTC\',\'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"\') FROM before b JOIN updated u ON u.id=b.id RETURNING id) SELECT id,slug,title,body,tag,location,image_url AS "imageUrl",is_story AS "isStory",likes_count AS "likesCount",created_at AS "createdAt",media_type AS "mediaType",is_reel AS "isReel",project_url AS "projectUrl",project_slug AS "projectSlug" FROM updated',
    [title,body,tag,location||null,imageUrl||null,isStory,mediaType,isReel,projectUrl||null,projectSlug||null,diaryEditMatch[1],crypto.randomUUID(),current.id]
   );
   if(!result.rows.length)return fail(404,"DIARY_NOT_FOUND","Diary not found");
   await notifyMutation({action:"edit",resourceType:"diary",id:result.rows[0].id,slug:result.rows[0].slug,locales:["ar"]});
   return out(result.rows[0]);
  }
  if(diaryLifecycleMatch&&method==="POST"){
   if(!current)return fail(401,"UNAUTHENTICATED","Authentication required");
   if(!(await can("content.write")))return fail(403,"FORBIDDEN","Missing content.write permission");
   const action=diaryLifecycleMatch[2].toLowerCase(),id=diaryLifecycleMatch[1];
   const result=await env.DB.query(
    `WITH target AS (SELECT id,slug,title,body,tag FROM daily_posts WHERE id=$1 FOR UPDATE), latest_event AS (SELECT action FROM audit_logs WHERE resource_type='daily_posts' AND resource_id=$1 AND action IN ('archive','restore') ORDER BY created_at DESC,id DESC LIMIT 1), recorded AS (INSERT INTO audit_logs(id,actor_user_id,action,resource_type,resource_id,before_json,after_json,created_at) SELECT $2,$3,$4::text,'daily_posts',target.id,to_jsonb(target)::text,jsonb_build_object('archived',$5::boolean)::text,to_char(clock_timestamp() AT TIME ZONE 'UTC','YYYY-MM-DD"T"HH24:MI:SS.MS"Z"') FROM target WHERE ($4::text='archive' AND COALESCE((SELECT action FROM latest_event),'restore')<>'archive') OR ($4::text='restore' AND (SELECT action FROM latest_event)='archive') RETURNING resource_id,action,created_at) SELECT EXISTS(SELECT 1 FROM target) AS "exists",EXISTS(SELECT 1 FROM recorded) AS "changed",(SELECT slug FROM target LIMIT 1) AS slug,(SELECT action FROM recorded LIMIT 1) AS action,(SELECT created_at FROM recorded LIMIT 1) AS "createdAt"`,
    [id,crypto.randomUUID(),current.id,action,action==="archive"]
   );
   const state=result.rows[0];
   if(!state?.exists)return fail(404,"DIARY_NOT_FOUND","Diary not found");
   if(!state.changed)return fail(409,action==="archive"?"ALREADY_ARCHIVED":"NOT_ARCHIVED",action==="archive"?"Diary is already archived":"Diary is not archived");
   await notifyMutation({action,resourceType:"diary",id,slug:state.slug||id,locales:["ar"]});
   return out({success:true,id,action,archived:action==="archive",createdAt:state.createdAt});
  }
  if(diaryRevisionsMatch&&method==="GET"){
   if(!current)return fail(401,"UNAUTHENTICATED","Authentication required");
   if(!(await can("content.read")))return fail(403,"FORBIDDEN","Missing content.read permission");
   const result=await env.DB.query("SELECT id,action,before_json AS \"before\",after_json AS \"after\",created_at AS \"createdAt\" FROM audit_logs WHERE resource_type='daily_posts' AND resource_id=$1 AND action IN ('create','update','archive','restore') ORDER BY created_at DESC,id DESC LIMIT 50",[diaryRevisionsMatch[1]]);
   return out({data:result.rows,total:result.rows.length});
  }
  const diaryLikeMatch=path.match(/^\/api\/diaries\/([0-9a-f-]{36})\/like$/i);
  if(diaryLikeMatch&&method==="POST"){
   const result=await env.DB.query("UPDATE daily_posts SET likes_count=likes_count+1 WHERE id=$1 AND COALESCE((SELECT action FROM audit_logs WHERE resource_type='daily_posts' AND resource_id=daily_posts.id AND action IN ('archive','restore') ORDER BY created_at DESC,id DESC LIMIT 1),'restore') <> 'archive' RETURNING likes_count",[diaryLikeMatch[1]]);
   if(!result.rows.length)return fail(404,"DIARY_NOT_FOUND","Diary not found");
   return out({success:true,likesCount:Number(result.rows[0].likes_count)});
  }
  if(path==="/api/admin/auth/logout"&&method==="POST"){const raw=request.headers.get("Authorization")||"",cookie=request.headers.get("Cookie")||"",cm=cookie.match(/(?:^|;\s*)mghal_admin_session=([^;]+)/);const t=raw.startsWith("Bearer ")?raw.slice(7):(cm?decodeURIComponent(cm[1]):"");if(t)await q("UPDATE admin_sessions SET revoked_at=? WHERE user_id=? AND token_hash=? AND revoked_at IS NULL",new Date().toISOString(),current.id,await hash(t)).run();return new Response(JSON.stringify({success:true}),{status:200,headers:{"Content-Type":"application/json","Set-Cookie":"mghal_admin_session=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax","Cache-Control":"no-store"}});}
  if(path==="/api/public/auth/google/config"&&method==="GET"){
   const enabled=env.GOOGLE_AUTH_ENABLED==="true"&&!!(env.GOOGLE_CLIENT_ID&&env.GOOGLE_CLIENT_SECRET&&env.GOOGLE_REDIRECT_URI&&env.PUBLIC_SITE_URL);
   return out({enabled,provider:"google"});
  }
  if(path==="/api/public/auth/google/start"&&method==="POST"){
   if(env.GOOGLE_AUTH_ENABLED!=="true"||!env.GOOGLE_CLIENT_ID||!env.GOOGLE_CLIENT_SECRET||!env.GOOGLE_REDIRECT_URI||!env.PUBLIC_SITE_URL)return fail(503,"GOOGLE_AUTH_NOT_CONFIGURED","Google sign-in is not enabled or configured yet");
   const b=await json();
   if(!validVisitorToken(b?.visitorToken)||Object.keys(b||{}).some(key=>!["visitorToken","returnPath"].includes(key)))return fail(400,"VALIDATION_ERROR","A valid visitor session is required");
   const site=new URL(env.PUBLIC_SITE_URL);
   if(site.protocol!=="https:"||site.username||site.password)return fail(503,"GOOGLE_AUTH_CONFIG_INVALID","The public site URL must be a trusted HTTPS origin");
   const returnPath=typeof b.returnPath==="string"&&b.returnPath.startsWith("/")&&!b.returnPath.startsWith("//")&&!b.returnPath.includes("\\")&&b.returnPath.length<=500?b.returnPath:"/";
   const state=base64url(randomBytes(32)),verifier=base64url(randomBytes(48)),challenge=base64url(new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(verifier))));
   const now=new Date().toISOString(),expires=new Date(Date.now()+10*60*1000).toISOString(),visitorHash="visitor:"+await hash(b.visitorToken);
   await q("DELETE FROM oauth_transactions WHERE expires_at<=?",now).run();
   await q("INSERT INTO oauth_transactions(state_hash,visitor_hash,code_verifier,return_path,expires_at) VALUES(?,?,?,?,?)",await hash(state),visitorHash,verifier,returnPath,expires).run();
   const authUrl=new URL("https://accounts.google.com/o/oauth2/v2/auth");
   for(const [key,value] of Object.entries({client_id:env.GOOGLE_CLIENT_ID,redirect_uri:env.GOOGLE_REDIRECT_URI,response_type:"code",scope:"openid email profile",state,code_challenge:challenge,code_challenge_method:"S256",prompt:"select_account"}))authUrl.searchParams.set(key,value);
   return out({authorizationUrl:authUrl.toString()});
  }
  if(path==="/api/public/auth/google/callback"&&method==="GET"){
   if(env.GOOGLE_AUTH_ENABLED!=="true"||!env.GOOGLE_CLIENT_ID||!env.GOOGLE_CLIENT_SECRET||!env.GOOGLE_REDIRECT_URI||!env.PUBLIC_SITE_URL)return identityRedirect(env.PUBLIC_SITE_URL||"https://mghalaosimi-web.vercel.app","/","failed");
   const siteUrl=env.PUBLIC_SITE_URL||"https://mghalaosimi-web.vercel.app",state=url.searchParams.get("state")||"";
   if(!state||state.length>200)return identityRedirect(siteUrl,"/","failed");
   const now=new Date().toISOString(),tx=await q("DELETE FROM oauth_transactions WHERE state_hash=? AND expires_at>? RETURNING visitor_hash,code_verifier,return_path",await hash(state),now).first();
   if(!tx)return identityRedirect(siteUrl,"/","expired");
   if(url.searchParams.has("error"))return identityRedirect(siteUrl,tx.return_path,"cancelled");
   const code=url.searchParams.get("code");
   if(!code||code.length>4096||!env.GOOGLE_CLIENT_ID||!env.GOOGLE_CLIENT_SECRET||!env.GOOGLE_REDIRECT_URI)return identityRedirect(siteUrl,tx.return_path,"failed");
   try{
    const form=new URLSearchParams({code,client_id:env.GOOGLE_CLIENT_ID,client_secret:env.GOOGLE_CLIENT_SECRET,redirect_uri:env.GOOGLE_REDIRECT_URI,grant_type:"authorization_code",code_verifier:tx.code_verifier});
    const tokenResponse=await fetch("https://oauth2.googleapis.com/token",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded","Accept":"application/json"},body:form});
    if(!tokenResponse.ok)return identityRedirect(siteUrl,tx.return_path,"failed");
    const tokenData=await tokenResponse.json();
    if(typeof tokenData.access_token!=="string"||tokenData.access_token.length>8192)return identityRedirect(siteUrl,tx.return_path,"failed");
    const profileResponse=await fetch("https://openidconnect.googleapis.com/v1/userinfo",{headers:{Authorization:"Bearer "+tokenData.access_token,Accept:"application/json"}});
    if(!profileResponse.ok)return identityRedirect(siteUrl,tx.return_path,"failed");
    const profile=await profileResponse.json();
    if(typeof profile.sub!=="string"||!profile.sub||typeof profile.email!=="string"||profile.email.length>254||!(profile.email_verified===true||profile.email_verified==="true"))return identityRedirect(siteUrl,tx.return_path,"unverified");
    const email=profile.email.trim().toLowerCase(),displayName=typeof profile.name==="string"?profile.name.trim().slice(0,120):"";
    const bySubject=await q("SELECT i.follower_id,f.status FROM follower_identities i JOIN followers f ON f.id=i.follower_id WHERE i.provider='google' AND i.provider_subject=? LIMIT 1",profile.sub).first();
    const byEmail=await q("SELECT provider_subject FROM follower_identities WHERE provider='google' AND email=? COLLATE NOCASE LIMIT 1",email).first();
    if(byEmail&&byEmail.provider_subject!==profile.sub)return identityRedirect(siteUrl,tx.return_path,"account-conflict");
    let targetFollowerId=bySubject?.follower_id||null;
    if(bySubject?.status==="blocked")return identityRedirect(siteUrl,tx.return_path,"blocked");
    const current=await q("SELECT id,status,display_name,consent_at FROM followers WHERE email_hash=? LIMIT 1",tx.visitor_hash).first();
    if(current?.status==="blocked")return identityRedirect(siteUrl,tx.return_path,"blocked");
    if(!targetFollowerId){
     if(!current){
      targetFollowerId=crypto.randomUUID();
      await q("INSERT INTO followers(id,email_hash,status) VALUES(?,?,'active')",targetFollowerId,tx.visitor_hash).run();
     }else targetFollowerId=current.id;
     await q("INSERT INTO follower_identities(id,follower_id,provider,provider_subject,email,email_verified,display_name,created_at,updated_at) VALUES(?,?,'google',?,?,1,?,?,?)",crypto.randomUUID(),targetFollowerId,profile.sub,email,displayName,now,now).run();
    }else if(current&&current.id!==targetFollowerId){
     await q("UPDATE followers SET display_name=COALESCE(display_name,?),consent_at=COALESCE(consent_at,?) WHERE id=?",current.display_name||null,current.consent_at||null,targetFollowerId).run();
     await env.DB.batch([q("DELETE FROM reactions WHERE follower_id=? AND EXISTS (SELECT 1 FROM reactions target WHERE target.follower_id=? AND target.target_type=reactions.target_type AND target.target_id=reactions.target_id AND target.reaction=reactions.reaction)",current.id,targetFollowerId),q("UPDATE reactions SET follower_id=? WHERE follower_id=?",targetFollowerId,current.id)]);
     await q("DELETE FROM reactions WHERE follower_id=?",current.id).run();
     await q("UPDATE comments SET follower_id=? WHERE follower_id=?",targetFollowerId,current.id).run();
     await q("UPDATE followers SET email_hash=?,status='unsubscribed',unsubscribed_at=COALESCE(unsubscribed_at,?) WHERE id=?", "merged:"+token(),now,current.id).run();
    }
    await q("UPDATE follower_identities SET email=?,email_verified=1,display_name=?,updated_at=? WHERE provider='google' AND provider_subject=?",email,displayName,now,profile.sub).run();
    await q("INSERT INTO follower_identity_sessions(visitor_hash,follower_id,created_at) VALUES(?,?,?) ON CONFLICT(visitor_hash) DO UPDATE SET follower_id=excluded.follower_id,created_at=excluded.created_at",tx.visitor_hash,targetFollowerId,now).run();
    if(tx.return_path==="/admin"||tx.return_path.startsWith("/admin/")){
     const adminUser=await q("SELECT id,email,status FROM admin_users WHERE email=? COLLATE NOCASE LIMIT 1",email).first();
     if(!adminUser||adminUser.status!=="active")return identityRedirect(siteUrl,"/admin/","unauthorized");
     const adminToken=token(),expires=new Date(Date.now()+86400000).toISOString(),ip=request.headers.get("X-Client-IP")||"unknown",ipHash=await hash(ip),userAgent=(request.headers.get("User-Agent")||"").slice(0,300)||null;
     await q("INSERT INTO admin_sessions(id,user_id,token_hash,expires_at,ip_hash,user_agent) VALUES(?,?,?,?,?,?)",crypto.randomUUID(),adminUser.id,await hash(adminToken),expires,ipHash,userAgent).run();
     await q("UPDATE admin_users SET last_login_at=?,updated_at=? WHERE id=?",now,now,adminUser.id).run();
     const target=new URL("/admin/",siteUrl);
     target.hash="admin_token="+encodeURIComponent(adminToken);
     return new Response(null,{status:302,headers:{Location:target.toString(),"Set-Cookie":`mghal_admin_session=${encodeURIComponent(adminToken)}; Path=/; Max-Age=86400; HttpOnly; Secure; SameSite=Lax`,"Cache-Control":"no-store"}});
    }
    return identityRedirect(siteUrl,tx.return_path,"connected");
   }catch(error){
    console.error("Google identity callback failed",error instanceof Error?error.message:"unknown");
    return identityRedirect(siteUrl,tx.return_path,"failed");
   }
  }
  if(path==="/api/public/auth/google/status"&&method==="POST"){
   const b=await json();if(!validVisitorToken(b?.visitorToken)||Object.keys(b||{}).some(key=>key!=="visitorToken"))return fail(400,"VALIDATION_ERROR","A valid visitor session is required");
   const f=await followerForVisitor(b.visitorToken);if(!f)return out({connected:false});
   const identity=await q("SELECT email,email_verified,display_name FROM follower_identities WHERE follower_id=? AND provider='google' LIMIT 1",f.id).first();
   return out({connected:!!identity,emailVerified:!!identity?.email_verified,suggestedName:identity?.display_name||null});
  }
  if(path==="/api/public/visitors"&&method==="POST"){
   const b=await json();if(!b||Object.keys(b).some(key=>!["visitorToken","path"].includes(key))||(b.visitorToken!=null&&!validVisitorToken(b.visitorToken)))return fail(400,"VALIDATION_ERROR","Invalid visitor session payload");const visitorToken=validVisitorToken(b.visitorToken)?b.visitorToken:token(),key="visitor:"+await hash(visitorToken);
   let f=await followerByHash(key);let fresh=false;
   if(!f){f={id:crypto.randomUUID(),status:"unsubscribed",display_name:null};fresh=true;await q("INSERT INTO followers(id,email_hash,status) VALUES(?,?,'unsubscribed')",f.id,key).run();}
   const page=typeof b?.path==="string"&&b.path.startsWith("/")?b.path.slice(0,500):"/";
   if(fresh)await q("INSERT INTO analytics_events(id,event_type,path,session_hash) VALUES(?,?,?,?)",crypto.randomUUID(),"visitor_start",page,await hash(visitorToken)).run();
   return out({visitorToken,status:f.status,displayName:f.display_name||null,guestFollowing:f.status==="active"&&f.display_name===null},201);
  }
  if(path==="/api/public/followers/count"&&method==="GET"){
   const [row,guests,visitors,views]=await Promise.all([
    q("SELECT COUNT(*) count FROM followers WHERE status='active' AND consent_at IS NOT NULL").first(),
    q("SELECT COUNT(*) count FROM followers WHERE status='active' AND consent_at IS NULL AND display_name IS NULL").first(),
    q("SELECT COUNT(*) count FROM followers").first(),
    q("SELECT COUNT(*) count FROM analytics_events").first()
   ]);
   return out({count:Number(row?.count||0),guestCount:Number(guests?.count||0),visitorsCount:Number(visitors?.count||0),pageViewsCount:Number(views?.count||0)});
  }
  if(path==="/api/public/followers/status"&&method==="POST"){
   const b=await json();if(!validVisitorToken(b?.visitorToken)||Object.keys(b||{}).some(key=>key!=="visitorToken"))return fail(400,"VALIDATION_ERROR","Invalid visitor session");
   const f=await followerForVisitor(b.visitorToken);
   return out({following:f?.status==="active",status:f?.status||"unknown",displayName:f?.display_name||null,consentAt:f?.consent_at||null});
  }
  if(path==="/api/public/followers/guest"&&method==="POST"){
   const b=await json();if(!validVisitorToken(b?.visitorToken)||Object.keys(b||{}).some(key=>key!=="visitorToken"))return fail(400,"VALIDATION_ERROR","Invalid visitor session");
   const f=await followerForVisitor(b.visitorToken);if(!f)return fail(401,"VISITOR_SESSION_REQUIRED","Register visitor session first");if(f.status==="blocked")return fail(403,"FOLLOW_BLOCKED","This visitor cannot follow updates");
   const row=await q("UPDATE followers SET status='active',display_name=NULL,consent_at=NULL,unsubscribed_at=NULL WHERE id=? RETURNING id,status",f.id).first();if(!row)return fail(409,"FOLLOW_FAILED","Unable to activate anonymous following");
   return out({success:true,following:true,anonymous:true});
  }
  if(path==="/api/public/followers"&&method==="POST"){
   const b=await json();if(!validVisitorToken(b?.visitorToken)||typeof b?.displayName!=="string"||b.displayName.trim().length<2||b.displayName.trim().length>80||b.consent!==true||Object.keys(b||{}).some(key=>!["visitorToken","displayName","consent"].includes(key)))return fail(400,"VALIDATION_ERROR","Provide a display name and explicit consent");
   const f=await followerForVisitor(b.visitorToken);
   if(!f)return fail(401,"VISITOR_SESSION_REQUIRED","Register visitor session first");
   if(f.status==="blocked")return fail(403,"FOLLOW_BLOCKED","This visitor cannot follow updates");
   const now=new Date().toISOString();
   const row=await q("UPDATE followers SET display_name=?,status='active',consent_at=?,unsubscribed_at=NULL WHERE id=? RETURNING id,status,display_name,consent_at",b.displayName.trim(),now,f.id).first();
   if(!row)return fail(409,"FOLLOW_FAILED","Unable to activate following");
   return out({success:true,following:true,data:row},200);
  }
  if(path==="/api/public/followers"&&method==="DELETE"){
   const b=await json();if(!validVisitorToken(b?.visitorToken)||Object.keys(b||{}).some(key=>key!=="visitorToken"))return fail(400,"VALIDATION_ERROR","Invalid visitor session");
   const f=await followerForVisitor(b.visitorToken),now=new Date().toISOString();
   const row=f?await q("UPDATE followers SET status='unsubscribed',unsubscribed_at=? WHERE id=? AND status='active' RETURNING id,status",now,f.id).first():null;
   return out({success:true,following:false,status:row?.status||"unsubscribed"});
  }
  if(path==="/api/public/events"&&method==="POST"){
   const b=await json();if(!b||!validVisitorToken(b.visitorToken)||!["page_view","project_view","article_view","certificate_view","contact_click","share","follow","unfollow","reaction","comment_submitted"].includes(b.eventType)||typeof b.path!=="string"||!b.path.startsWith("/"))return fail(400,"VALIDATION_ERROR","Invalid event payload");
   const f=await followerForVisitor(b.visitorToken);if(!f||!["active","unverified","unsubscribed"].includes(f.status))return fail(401,"VISITOR_SESSION_REQUIRED","Register visitor session first");
   let ref=null;try{ref=b.referrer?new URL(b.referrer).hostname:null}catch{}
   await q("INSERT INTO analytics_events(id,event_type,path,target_type,target_id,referrer_host,session_hash) VALUES(?,?,?,?,?,?,?)",crypto.randomUUID(),b.eventType,b.path.slice(0,500),b.targetType||null,b.targetId||null,ref,await hash(b.visitorToken)).run();return out({success:true},202);
  }
  if(path==="/api/public/articles"&&method==="GET"){
   const locale=url.searchParams.get("locale");
   if(locale&&!["ar","en"].includes(locale))return fail(400,"VALIDATION_ERROR","Invalid article locale");
   const mediaJoin="LEFT JOIN media m ON m.id=a.cover_media_id AND COALESCE((SELECT visibility FROM media_admin_metadata meta WHERE meta.media_id=m.id),'private') IN ('public','unlisted') AND COALESCE((SELECT lifecycle_state FROM media_admin_metadata meta WHERE meta.media_id=m.id),'active')='active'";
   const rows=locale
    ?q("SELECT a.id,a.slug,a.locale,a.title,a.excerpt,a.category_id,a.cover_media_id,m.public_url AS cover_image_url,a.published_at FROM articles a "+mediaJoin+" WHERE a.status='Published' AND a.published_at IS NOT NULL AND a.locale=? ORDER BY a.published_at DESC LIMIT 50",locale)
    :q("SELECT a.id,a.slug,a.locale,a.title,a.excerpt,a.category_id,a.cover_media_id,m.public_url AS cover_image_url,a.published_at FROM articles a "+mediaJoin+" WHERE a.status='Published' AND a.published_at IS NOT NULL ORDER BY a.published_at DESC LIMIT 50");
   return out({data:(await rows.all()).results});
  }
  if(path.startsWith("/api/public/articles/")&&method==="GET"){
   const slug=decodeURIComponent(path.split("/").pop());
   const locale=url.searchParams.get("locale");
   if(locale&&!["ar","en"].includes(locale))return fail(400,"VALIDATION_ERROR","Invalid article locale");
   const mediaJoin="LEFT JOIN media m ON m.id=a.cover_media_id AND COALESCE((SELECT visibility FROM media_admin_metadata meta WHERE meta.media_id=m.id),'private') IN ('public','unlisted') AND COALESCE((SELECT lifecycle_state FROM media_admin_metadata meta WHERE meta.media_id=m.id),'active')='active'";
   const row=locale
    ?await q("SELECT a.id,a.slug,a.locale,a.title,a.excerpt,a.body,a.category_id,a.cover_media_id,m.public_url AS cover_image_url,a.seo_title,a.seo_description,a.published_at FROM articles a "+mediaJoin+" WHERE a.slug=? AND a.locale=? AND a.status='Published' AND a.published_at IS NOT NULL LIMIT 1",slug,locale).first()
    :await q("SELECT a.id,a.slug,a.locale,a.title,a.excerpt,a.body,a.category_id,a.cover_media_id,m.public_url AS cover_image_url,a.seo_title,a.seo_description,a.published_at FROM articles a "+mediaJoin+" WHERE a.slug=? AND a.status='Published' AND a.published_at IS NOT NULL LIMIT 1",slug).first();
   return row?out(row):fail(404,"NOT_FOUND","Article not found");
  }
  if(path==="/api/public/comments"&&method==="POST"){
   const b=await json();if(!b||!validVisitorToken(b.visitorToken)||typeof b.articleId!=="string"||typeof b.body!=="string"||b.body.trim().length<2||b.body.length>2000)return fail(400,"VALIDATION_ERROR","Invalid comment");
   const f=await followerForVisitor(b.visitorToken);if(!f||!["active","unverified"].includes(f.status))return fail(401,"VISITOR_SESSION_REQUIRED","Register visitor session first");
   const a=await q("SELECT id FROM articles WHERE id=? AND status='Published'",b.articleId).first();if(!a)return fail(404,"ARTICLE_NOT_FOUND","Published article not found");
   const id=crypto.randomUUID();await q("INSERT INTO comments(id,article_id,follower_id,body,status) VALUES(?,?,?,?,'pending')",id,b.articleId,f.id,b.body.trim()).run();return out({id,status:"pending"},201);
  }
  if(path==="/api/public/site-reactions"&&method==="GET"){
   const targetId=url.searchParams.get("targetId")||"mghal-home";if(targetId!=="mghal-home")return fail(404,"TARGET_NOT_FOUND","Unknown site reaction target");
   const visitorToken=request.headers.get("X-Visitor-Token")||url.searchParams.get("visitorToken");if(visitorToken&&!validVisitorToken(visitorToken))return fail(400,"VALIDATION_ERROR","Invalid visitor token");
   let viewerLiked=false;if(visitorToken){const f=await followerForVisitor(visitorToken);if(f&&f.status!=="blocked"){const identityHash=await hash(f.id);viewerLiked=!!(await q("SELECT id FROM analytics_events WHERE event_type='reaction' AND target_type='page' AND target_id=? AND session_hash=? LIMIT 1",targetId,identityHash).first());}}
   const count=await q("SELECT COUNT(DISTINCT session_hash) count FROM analytics_events WHERE event_type='reaction' AND target_type='page' AND target_id=? AND session_hash IS NOT NULL",targetId).first();
   return out({targetType:"page",targetId,counts:{like:Number(count?.count||0)},viewerReactions:{like:viewerLiked},reacted:viewerLiked});
  }
  if(path==="/api/public/site-reactions"&&method==="POST"){
   const b=await json();if(!b||b.targetId!=="mghal-home"||b.reaction!=="like"||!validVisitorToken(b.visitorToken)||Object.keys(b).some(key=>!["visitorToken","targetId","reaction"].includes(key)))return fail(400,"VALIDATION_ERROR","Invalid site reaction");
   const f=await followerForVisitor(b.visitorToken);if(!f||!["active","unverified","unsubscribed"].includes(f.status))return fail(401,"VISITOR_SESSION_REQUIRED","Register visitor session first");
   const identityHash=await hash(f.id),existing=await q("SELECT id FROM analytics_events WHERE event_type='reaction' AND target_type='page' AND target_id=? AND session_hash=? LIMIT 1",b.targetId,identityHash).first();
   if(existing)return out({success:true,created:false});
   await q("INSERT INTO analytics_events(id,event_type,path,target_type,target_id,session_hash) VALUES(?,'reaction','/','page',?,?)",crypto.randomUUID(),b.targetId,identityHash).run();
   return out({success:true,created:true});
  }
  if(path==="/api/public/site-reactions"&&method==="DELETE"){
   const b=await json();if(!b||b.targetId!=="mghal-home"||!validVisitorToken(b.visitorToken)||Object.keys(b).some(key=>!["visitorToken","targetId","reaction"].includes(key))||(b.reaction!==undefined&&b.reaction!=="like"))return fail(400,"VALIDATION_ERROR","Invalid site reaction removal");
   const f=await followerForVisitor(b.visitorToken);if(!f)return fail(401,"VISITOR_SESSION_REQUIRED","Register visitor session first");
   const identityHash=await hash(f.id),removed=await q("DELETE FROM analytics_events WHERE event_type='reaction' AND target_type='page' AND target_id=? AND session_hash=? RETURNING id",b.targetId,identityHash).first();
   return out({success:true,removed:!!removed});
  }
  if(path==="/api/public/reactions"&&method==="GET"){
   const targetType=url.searchParams.get("targetType"),targetId=url.searchParams.get("targetId");
   if(!["article","project"].includes(targetType)||!targetId||targetId.length>100)return fail(400,"VALIDATION_ERROR","Invalid reaction target");
   const table=targetType==="article"?"articles":"projects",where=targetType==="article"?"status='Published'":"is_published=1";
   const target=await q("SELECT id FROM "+table+" WHERE id=? AND "+where,targetId).first();if(!target)return fail(404,"TARGET_NOT_FOUND","Published target not found");
   const rows=await q("SELECT reaction,COUNT(*) count FROM reactions WHERE target_type=? AND target_id=? GROUP BY reaction",targetType,targetId).all();
   const counts={like:0,clap:0};for(const row of rows.results||[])if(row.reaction in counts)counts[row.reaction]=Number(row.count)||0;
   let viewerReactions={like:false,clap:false};const visitorToken=request.headers.get("X-Visitor-Token")||url.searchParams.get("visitorToken");if(visitorToken&&!validVisitorToken(visitorToken))return fail(400,"VALIDATION_ERROR","Invalid visitor token");
   if(visitorToken&&visitorToken.length>=32){const f=await followerForVisitor(visitorToken);if(f&&f.status!=="blocked"){const [like,clap]=await Promise.all([
    q("SELECT 1 FROM reactions WHERE target_type=? AND target_id=? AND follower_id=? AND reaction='like' LIMIT 1",targetType,targetId,f.id).first(),
    q("SELECT 1 FROM reactions WHERE target_type=? AND target_id=? AND follower_id=? AND reaction='clap' LIMIT 1",targetType,targetId,f.id).first()
   ]);viewerReactions={like:!!like,clap:!!clap};}}
   return out({targetType,targetId,counts,reacted:viewerReactions.like,viewerReactions});
  }
  if(path==="/api/public/comments"&&method==="GET"){
   const articleId=url.searchParams.get("articleId");if(!articleId)return fail(400,"VALIDATION_ERROR","Article ID is required");
   const article=await q("SELECT id FROM articles WHERE id=? AND status='Published'",articleId).first();if(!article)return fail(404,"ARTICLE_NOT_FOUND","Published article not found");
   const rows=await q("SELECT c.id,c.body,c.created_at,COALESCE(f.display_name,'زائر') display_name FROM comments c LEFT JOIN followers f ON f.id=c.follower_id WHERE c.article_id=? AND c.status='approved' ORDER BY c.created_at ASC LIMIT 100",articleId).all();
   return out({data:rows.results});
  }
  if(path==="/api/public/reactions"&&method==="POST"){
   const b=await json();if(!b||!["article","project"].includes(b.targetType)||typeof b.targetId!=="string"||b.targetId.length<1||b.targetId.length>100||!["like","clap"].includes(b.reaction)||!validVisitorToken(b.visitorToken)||Object.keys(b).some(key=>!["visitorToken","targetType","targetId","reaction"].includes(key)))return fail(400,"VALIDATION_ERROR","Invalid reaction");
   const f=await followerForVisitor(b.visitorToken);if(!f||!["active","unverified","unsubscribed"].includes(f.status))return fail(401,"VISITOR_SESSION_REQUIRED","Register visitor session first");
   const table=b.targetType==="article"?"articles":"projects",where=b.targetType==="article"?"status='Published'":"is_published=1";const target=await q("SELECT id FROM "+table+" WHERE id=? AND "+where,b.targetId).first();if(!target)return fail(404,"TARGET_NOT_FOUND","Published target not found");
   const result=await q("INSERT INTO reactions(id,target_type,target_id,follower_id,reaction) VALUES(?,?,?,?,?) ON CONFLICT(target_type,target_id,follower_id,reaction) DO NOTHING",crypto.randomUUID(),b.targetType,b.targetId,f.id,b.reaction).run();
   return out({success:true,created:Number(result?.meta?.changes||0)===1},200);
  }
  if(path==="/api/public/reactions"&&method==="DELETE"){
   const b=await json();if(!b||!["article","project"].includes(b.targetType)||typeof b.targetId!=="string"||b.targetId.length<1||b.targetId.length>100||!validVisitorToken(b.visitorToken)||!["like","clap"].includes(b.reaction||"like")||Object.keys(b).some(key=>!["visitorToken","targetType","targetId","reaction"].includes(key)))return fail(400,"VALIDATION_ERROR","Invalid reaction removal");
   const f=await followerForVisitor(b.visitorToken);if(!f)return fail(401,"VISITOR_SESSION_REQUIRED","Register visitor session first");
   const result=await q("DELETE FROM reactions WHERE target_type=? AND target_id=? AND follower_id=? AND reaction=? RETURNING id",b.targetType,b.targetId,f.id,b.reaction||"like").first();
   return out({success:true,removed:!!result});
  }
  if(admin&&path==="/api/admin/audit-logs"&&method==="GET"){
   if(!(await can("users.manage")))return fail(403,"FORBIDDEN","Missing users.manage permission");
   const rows=await q("SELECT a.id,a.action,a.resource_type,a.resource_id,a.created_at,u.email actor_email FROM audit_logs a LEFT JOIN admin_users u ON u.id=a.actor_user_id ORDER BY a.created_at DESC LIMIT 100").all();
   return out({data:rows.results});
  }
  if(admin&&path==="/api/admin/access-control"&&method==="GET"){
   if(!(await can("users.manage")))return fail(403,"FORBIDDEN","Missing users.manage permission");
   const rows=await q("SELECT r.name role,p.code,p.description FROM roles r LEFT JOIN role_permissions rp ON rp.role_id=r.id LEFT JOIN permissions p ON p.id=rp.permission_id ORDER BY r.name,p.code").all();
   return out({data:rows.results.filter(row=>row.code)});
  }
  if(admin&&path==="/api/admin/sessions"&&method==="GET"){
   const actorRole=await q("SELECT r.name FROM admin_user_roles ur JOIN roles r ON r.id=ur.role_id WHERE ur.user_id=? LIMIT 1",current.id).first();
   if(actorRole?.name!=="owner")return fail(403,"FORBIDDEN","Only the owner may inspect administration sessions");
   const raw=(request.headers.get("Authorization")||"").slice(7),tokenHash=await hash(raw),now=new Date().toISOString();
   const rows=await q("SELECT s.id,u.email,u.display_name,s.created_at,s.expires_at,s.user_agent,CASE WHEN s.token_hash=? THEN 1 ELSE 0 END is_current FROM admin_sessions s JOIN admin_users u ON u.id=s.user_id WHERE s.revoked_at IS NULL AND s.expires_at::timestamptz>? ORDER BY s.created_at DESC LIMIT 100",tokenHash,now).all();
   return out({data:rows.results,total:rows.results.length});
  }
  if(admin&&path.match(/^\/api\/admin\/sessions\/[^/]+\/revoke$/)&&method==="POST"){
   const actorRole=await q("SELECT r.name FROM admin_user_roles ur JOIN roles r ON r.id=ur.role_id WHERE ur.user_id=? LIMIT 1",current.id).first();
   if(actorRole?.name!=="owner")return fail(403,"FORBIDDEN","Only the owner may revoke administration sessions");
   const id=decodeURIComponent(path.split("/")[4]),raw=(request.headers.get("Authorization")||"").slice(7),tokenHash=await hash(raw);
   const ownSession=await q("SELECT id FROM admin_sessions WHERE id=? AND token_hash=? AND revoked_at IS NULL",id,tokenHash).first();
   if(ownSession)return fail(409,"CURRENT_SESSION_REVOKE_USE_LOGOUT","Use the normal sign-out action to end the current session");
   const now=new Date().toISOString();
   const revoked=await q("WITH changed AS (UPDATE admin_sessions SET revoked_at=? WHERE id=? AND revoked_at IS NULL AND expires_at::timestamptz>? AND token_hash<>? RETURNING id,user_id,expires_at), audited AS (INSERT INTO audit_logs(id,actor_user_id,action,resource_type,resource_id,after_json) SELECT ?,?,'session_revoke','admin_session',changed.id,jsonb_build_object('user_id',changed.user_id,'expires_at',changed.expires_at)::text FROM changed RETURNING id) SELECT id FROM changed",now,id,now,tokenHash,crypto.randomUUID(),current.id).first();
   if(!revoked)return fail(404,"SESSION_NOT_FOUND","Active administration session not found");
   return out({success:true,id:revoked.id});
  }
  if(admin&&path==="/api/admin/users"&&method==="GET"){
   if(!(await can("users.manage")))return fail(403,"FORBIDDEN","Missing users.manage permission");
   const rows=await q("SELECT u.id,u.email,u.display_name,u.status,u.created_at,u.last_login_at,STRING_AGG(r.name, ', ') roles FROM admin_users u LEFT JOIN admin_user_roles ur ON ur.user_id=u.id LEFT JOIN roles r ON r.id=ur.role_id GROUP BY u.id ORDER BY u.created_at DESC").all();return out({data:rows.results});
  }
  if(admin&&path==="/api/admin/users"&&method==="POST"){
   if(!(await can("users.manage")))return fail(403,"FORBIDDEN","Missing users.manage permission");const b=await json();if(!b||Object.keys(b).some(key=>!["email","password","displayName","role"].includes(key))||typeof b.email!=="string"||! /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b.email)||typeof b.password!=="string"||b.password.length<12||b.password.length>200||typeof b.displayName!=="string"||b.displayName.trim().length<2||b.displayName.length>120||! ["editor","analyst","administrator","reviewer","read_only"].includes(b.role))return fail(400,"VALIDATION_ERROR","Invalid user payload");
   const salt=crypto.getRandomValues(new Uint8Array(16)),key=await crypto.subtle.importKey("raw",new TextEncoder().encode(b.password),"PBKDF2",false,["deriveBits"]),bits=await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt,iterations:210000},key,256),b64=x=>btoa(String.fromCharCode(...x)),passwordHash="pbkdf2-sha256$210000$"+b64(salt)+"$"+b64(new Uint8Array(bits)),id=crypto.randomUUID();
   const created=await q("WITH chosen_role AS (SELECT id FROM roles WHERE name=?), created_user AS (INSERT INTO admin_users(id,email,password_hash,display_name,status) SELECT ?,?,?,?,'active' FROM chosen_role RETURNING id), assigned_role AS (INSERT INTO admin_user_roles(user_id,role_id) SELECT created_user.id,chosen_role.id FROM created_user CROSS JOIN chosen_role RETURNING user_id), audit_event AS (INSERT INTO audit_logs(id,actor_user_id,action,resource_type,resource_id,after_json) SELECT ?,?,'create','admin_user',?,? FROM assigned_role RETURNING id) SELECT user_id FROM assigned_role",b.role,id,b.email.trim().toLowerCase(),passwordHash,b.displayName.trim(),crypto.randomUUID(),current.id,id,JSON.stringify({role:b.role,status:"active"})).first();if(!created?.user_id)return fail(409,"USER_CREATE_FAILED","Could not create the account, assign its requested role and record the audit event");return out({id,email:b.email.trim().toLowerCase(),displayName:b.displayName.trim(),role:b.role},201);
  }
  if(admin&&path.match(/^\/api\/admin\/users\/[^/]+\/role$/)&&method==="PATCH"){
   if(!(await can("users.manage")))return fail(403,"FORBIDDEN","Missing users.manage permission");
   const actorRole=await q("SELECT r.name FROM admin_user_roles ur JOIN roles r ON r.id=ur.role_id WHERE ur.user_id=? LIMIT 1",current.id).first();
   if(actorRole?.name!=="owner")return fail(403,"FORBIDDEN","Only the owner may change administrative roles");
   const id=path.split("/")[4],b=await json();
   if(id===current.id)return fail(409,"SELF_ROLE_CHANGE_DENIED","You cannot change your own role");
   if(!["editor","analyst","administrator","reviewer","read_only"].includes(b?.role))return fail(400,"VALIDATION_ERROR","Unsupported administrative role");
   const assignableRole=await q("SELECT id FROM roles WHERE name=?",b.role).first();if(!assignableRole)return fail(409,"ROLE_NOT_CONFIGURED","The requested role is not configured");
   const target=await q("SELECT u.id,r.name role FROM admin_users u LEFT JOIN admin_user_roles ur ON ur.user_id=u.id LEFT JOIN roles r ON r.id=ur.role_id WHERE u.id=? LIMIT 1",id).first();
   if(!target)return fail(404,"NOT_FOUND","User not found");
   if(target.role==="owner")return fail(409,"OWNER_ROLE_PROTECTED","The owner role cannot be changed here");
   const changes=await env.DB.batch([
    q("DELETE FROM admin_user_roles WHERE user_id=?",id),
    q("INSERT INTO admin_user_roles(user_id,role_id) SELECT ?,id FROM roles WHERE name=?",id,b.role),
    q("INSERT INTO audit_logs(id,actor_user_id,action,resource_type,resource_id,before_json,after_json) VALUES(?,?,?,?,?,?,?)",crypto.randomUUID(),current.id,"role_change","admin_user",id,JSON.stringify({role:target.role}),JSON.stringify({role:b.role}))
   ]);
   if(Number(changes?.[1]?.meta?.changes||0)!==1)return fail(409,"ROLE_ASSIGNMENT_FAILED","The requested role could not be assigned");
   return out({success:true,id,role:b.role});
  }
  if(admin&&path.startsWith("/api/admin/users/")&&method==="PATCH"){
   if(!(await can("users.manage")))return fail(403,"FORBIDDEN","Missing users.manage permission");const id=path.split("/").pop(),b=await json();if(id===current.id)return fail(409,"SELF_STATUS_CHANGE_DENIED","You cannot change your own account status");if(!["active","disabled","locked"].includes(b?.status))return fail(400,"VALIDATION_ERROR","Invalid account status");const target=await q("SELECT u.id,u.status,r.name role FROM admin_users u LEFT JOIN admin_user_roles ur ON ur.user_id=u.id LEFT JOIN roles r ON r.id=ur.role_id WHERE u.id=?",id).first();if(!target)return fail(404,"NOT_FOUND","User not found");if(target.role==="owner"&&b.status!=="active"){const count=await q("SELECT COUNT(*) n FROM admin_users u JOIN admin_user_roles ur ON ur.user_id=u.id JOIN roles r ON r.id=ur.role_id WHERE r.name='owner' AND u.status='active'").first();if(Number(count?.n||0)<=1)return fail(409,"LAST_OWNER_PROTECTED","Cannot disable the last active owner");}const statusBatch=await env.DB.batch([q("UPDATE admin_users SET status=?,updated_at=? WHERE id=? AND status=? RETURNING id",b.status,new Date().toISOString(),id,target.status),q("INSERT INTO audit_logs(id,actor_user_id,action,resource_type,resource_id,before_json,after_json) SELECT ?,?,'status_change','admin_user',?,?,? WHERE EXISTS(SELECT 1 FROM admin_users WHERE id=? AND status=?)",crypto.randomUUID(),current.id,id,JSON.stringify({status:target.status}),JSON.stringify({status:b.status}),id,b.status)]);if(Number(statusBatch?.[0]?.meta?.changes||0)!==1||Number(statusBatch?.[1]?.meta?.changes||0)!==1)return fail(409,"USER_STATUS_CONFLICT","The account status changed concurrently; reload and retry");return out({success:true,id,status:b.status});
  }
  if(admin&&path.startsWith("/api/admin/")&&method==="GET"&&resources[path.split("/")[3]]){
   if(!(await can("content.read")))return fail(403,"FORBIDDEN","Missing content.read permission");const name=path.split("/")[3],c=resources[name],orderBy=c.cols.includes("created_at")?"created_at DESC":c.cols.includes("sort_order")?"sort_order ASC":c.cols.includes("updated_at")?"updated_at DESC":"id ASC",rows=await q("SELECT "+c.cols.join(",")+",EXISTS(SELECT 1 FROM admin_resource_archive_snapshots s WHERE s.resource_table=? AND s.resource_id="+c.table+".id AND s.restored_at IS NULL) AS is_archived FROM "+c.table+" ORDER BY "+orderBy+" LIMIT 200",c.table).all();return out({data:rows.results,total:rows.results.length});
  }
     const resourceRestore=path.match(/^\/api\/admin\/([^/]+)\/([^/]+)\/restore$/);
   if(admin&&resourceRestore&&method==="POST"&&resources[resourceRestore[1]]){
    if(!(await can("content.write")))return fail(403,"FORBIDDEN","Missing content.write permission");
    const name=resourceRestore[1],id=decodeURIComponent(resourceRestore[2]),c=resources[name];
    const archive=await q("SELECT id,snapshot FROM admin_resource_archive_snapshots WHERE resource_table=? AND resource_id=? AND restored_at IS NULL ORDER BY archived_at DESC LIMIT 1",c.table,id).first();
    if(!archive)return fail(404,"ARCHIVE_NOT_FOUND","No active archive snapshot exists");
    let snapshot=archive.snapshot;if(typeof snapshot==="string"){try{snapshot=JSON.parse(snapshot)}catch{return fail(500,"ARCHIVE_CORRUPT","Archive snapshot could not be decoded")}}
    const keys=c.fields.filter(key=>Object.prototype.hasOwnProperty.call(snapshot,key));
    if(c.cols.includes("updated_at")&&!keys.includes("updated_at")){keys.push("updated_at");snapshot.updated_at=new Date().toISOString()}
    if(!keys.length)return fail(409,"RESTORE_UNSUPPORTED","No restorable fields are available");
    const restoredAt=new Date().toISOString();
    const batch=await env.DB.batch([
     q("UPDATE "+c.table+" SET "+keys.map(key=>key+"=?").join(",")+" WHERE id=? RETURNING "+c.cols.join(","),...keys.map(key=>snapshot[key]),id),
     q("UPDATE admin_resource_archive_snapshots SET restored_at=? WHERE id=? AND restored_at IS NULL",restoredAt,archive.id),
     q("INSERT INTO audit_logs(id,actor_user_id,action,resource_type,resource_id,before_json,after_json) VALUES(?,?,?,?,?,?,?)",crypto.randomUUID(),current.id,"restore",c.table,id,JSON.stringify({archived:true}),JSON.stringify({...snapshot,id,updated_at:restoredAt}))
    ]);
    if(Number(batch?.[0]?.meta?.changes||0)!==1)return fail(404,"NOT_FOUND","Archived record no longer exists");
    const row=batch?.[0]?.results?.[0]||{...snapshot,id,updated_at:restoredAt};
    await notifyMutation({action:"restore",resourceType:mapResourceInvalidationType(name),id,slug:row.slug||id,locales:row.locale?[row.locale]:["ar","en"]});
    return out({success:true,record:row});
   }
if(admin&&path.startsWith("/api/admin/")&&["POST","PATCH","DELETE"].includes(method)&&resources[path.split("/")[3]]){
   const name=path.split("/")[3],c=resources[name],id=path.split("/")[4];if(method==="DELETE"){
     if(!(await can("content.delete")))return fail(403,"FORBIDDEN","Missing content.delete permission");
     if(!id)return fail(400,"INVALID_ID","Record id required");
     const before=await q("SELECT "+c.cols.join(",")+" FROM "+c.table+" WHERE id=?",id).first();
     if(!before)return fail(404,"NOT_FOUND","Record not found");
     const activeArchive=await q("SELECT id FROM admin_resource_archive_snapshots WHERE resource_table=? AND resource_id=? AND restored_at IS NULL LIMIT 1",c.table,id).first();
     if(activeArchive)return fail(409,"ALREADY_ARCHIVED","This record is already archived");
     const assignments=[],values=[],after={...before};
     if(c.cols.includes("archived")){assignments.push("archived=1");after.archived=1;}
     if(c.cols.includes("is_published")){assignments.push("is_published=0");after.is_published=0;}
     if(c.cols.includes("status")&&["projects","articles"].includes(name)){assignments.push("status='Archived'");after.status="Archived";}
     const now=new Date().toISOString();
     if(c.cols.includes("updated_at")){assignments.push("updated_at=?");values.push(now);after.updated_at=now;}
     if(!assignments.length)return fail(409,"ARCHIVE_UNSUPPORTED","This resource has no safe archive state");
     values.push(id);
     const batch=await env.DB.batch([
      q("INSERT INTO admin_resource_archive_snapshots(id,resource_table,resource_id,snapshot,actor_user_id,reason) VALUES(?,?,?,?,?,?)",crypto.randomUUID(),c.table,id,JSON.stringify(before),current.id,"owner_archive"),
      q("UPDATE "+c.table+" SET "+assignments.join(",")+" WHERE id=?",...values),
      q("INSERT INTO audit_logs(id,actor_user_id,action,resource_type,resource_id,before_json,after_json) VALUES(?,?,?,?,?,?,?)",crypto.randomUUID(),current.id,"archive",c.table,id,JSON.stringify(before),JSON.stringify(after))
     ]);
     if(Number(batch?.[1]?.meta?.changes||0)!==1)return fail(409,"ARCHIVE_FAILED","The record could not be archived safely");
     await notifyMutation({action:"archive",resourceType:mapResourceInvalidationType(name),id,slug:before.slug||id,locales:before.locale?[before.locale]:["ar","en"]});
     return out({success:true,id,archived:true});
    }
    if(!(await can("content.write")))return fail(403,"FORBIDDEN","Missing content.write permission");const b=await json();if(!b||typeof b!=="object"||Array.isArray(b))return fail(400,"VALIDATION_ERROR","Invalid content payload");const keys=Object.keys(b);if(!keys.length||keys.some(k=>!c.fields.includes(k)))return fail(400,"VALIDATION_ERROR","Unsupported or empty content fields");const jsonFieldTypes={organizations:{focus_en:"array",focus_ar:"array"},organization_repositories:{stack_json:"array"},institution_repositories:{stack_json:"array"},resume_sections:{content_json:"object"}};for(const [field,kind] of Object.entries(jsonFieldTypes[name]||{})){if(Object.prototype.hasOwnProperty.call(b,field)){let value=b[field];if(typeof value==="string"){try{value=JSON.parse(value)}catch{return fail(400,"INVALID_JSON_FIELD","Invalid JSON in "+field)}}if(kind==="array"&&(!Array.isArray(value)||value.some(item=>typeof item!=="string"&&(!item||typeof item!=="object"))))return fail(400,"INVALID_JSON_FIELD",field+" must be a JSON array");if(kind==="object"&&(!value||typeof value!=="object"||Array.isArray(value)))return fail(400,"INVALID_JSON_FIELD",field+" must be a JSON object");b[field]=value}}if(name==="learning_progress"&&b.progress_percent!==undefined&&(!Number.isFinite(Number(b.progress_percent))||Number(b.progress_percent)<0||Number(b.progress_percent)>100))return fail(400,"VALIDATION_ERROR","Progress must be between 0 and 100");
   if(name==="projects"&&((method==="POST"||b.status!==undefined)&&!(["Completed","In Progress","Experimental","Incomplete","Paused","Planned","Archived"].includes(b.status))))return fail(400,"VALIDATION_ERROR","Invalid project status");if(name==="articles"&&((b.locale!==undefined&& !["ar","en"].includes(b.locale))||(b.status!==undefined&& !["Draft","Scheduled","Published","Archived"].includes(b.status))||(b.body!==undefined&&(typeof b.body!=="string"||b.body.length>50000))||(method==="POST"&&(!["ar","en"].includes(b.locale)||typeof b.body!=="string"))))return fail(400,"VALIDATION_ERROR","Invalid article fields");
   if(method==="POST"){const newId=crypto.randomUUID(),now=new Date().toISOString(),data={...b};if(name==="articles"&&!data.status)data.status="Published";if(c.cols.includes("created_at"))data.created_at=now;if(c.cols.includes("updated_at"))data.updated_at=now;if(c.cols.includes("author_id")&&!data.author_id)data.author_id=current.id;if(name==="articles"&&data.status==="Published"&&!data.published_at)data.published_at=now;const insertKeys=Object.keys(data),row=await q("WITH created AS (INSERT INTO "+c.table+" (id,"+insertKeys.join(",")+") VALUES (?,"+insertKeys.map(()=>"?").join(",")+") RETURNING "+c.cols.join(",") + "), audited AS (INSERT INTO audit_logs(id,actor_user_id,action,resource_type,resource_id,after_json) SELECT ?,?,'create',?,?,to_jsonb(created)::text FROM created RETURNING id) SELECT "+c.cols.join(",")+" FROM created",newId,...insertKeys.map(k=>data[k]),crypto.randomUUID(),current.id,c.table,newId).first();if(!row)return fail(409,"CREATE_CONFLICT","The record could not be created with its audit event");await notifyMutation({action:"create",resourceType:mapResourceInvalidationType(name),id:newId,slug:row.slug||newId,locales:row.locale?[row.locale]:["ar","en"]});return out(row,201);}
   if(method==="PATCH"){if(!id)return fail(400,"INVALID_ID","Record id required");const data={...b};if(name==="articles"&&data.status==="Published"&&!data.published_at)data.published_at=new Date().toISOString();if(c.cols.includes("updated_at"))data.updated_at=new Date().toISOString();const updateKeys=Object.keys(data),row=await q("WITH prior AS (SELECT "+c.cols.join(",")+" FROM "+c.table+" WHERE id=? FOR UPDATE), updated AS (UPDATE "+c.table+" AS target SET "+updateKeys.map(k=>k+"=?").join(",")+" FROM prior WHERE target.id=prior.id RETURNING "+c.cols.map(k=>"target."+k).join(",") + "), audited AS (INSERT INTO audit_logs(id,actor_user_id,action,resource_type,resource_id,before_json,after_json) SELECT ?,?,'update',?,?,to_jsonb(prior)::text,to_jsonb(updated)::text FROM prior JOIN updated ON updated.id=prior.id RETURNING id) SELECT "+c.cols.join(",")+" FROM updated",id,...updateKeys.map(k=>data[k]),crypto.randomUUID(),current.id,c.table,id).first();if(!row)return fail(404,"NOT_FOUND","Record not found");await notifyMutation({action:row.is_published===0||row.status==="Archived"||row.status==="Draft"?"hide":"edit",resourceType:mapResourceInvalidationType(name),id,slug:row.slug||id,locales:row.locale?[row.locale]:["ar","en"]});return out(row);}
  }
  if(path.startsWith("/api/public/media/")&&method==="GET"){const id=path.split("/").pop(),row=await q("SELECT m.blob_data,m.mime_type FROM media m WHERE m.id=? AND COALESCE((SELECT visibility FROM media_admin_metadata meta WHERE meta.media_id=m.id),'private') IN ('public','unlisted') AND COALESCE((SELECT lifecycle_state FROM media_admin_metadata meta WHERE meta.media_id=m.id),'active')='active' AND ((m.mime_type LIKE 'image/%' AND (EXISTS (SELECT 1 FROM projects p WHERE p.cover_media_id=m.id AND p.is_published=1 AND p.status<>'Archived') OR EXISTS (SELECT 1 FROM identity_profiles i WHERE i.avatar_media_id=m.id AND i.is_published=1) OR EXISTS (SELECT 1 FROM achievements a WHERE a.media_id=m.id AND a.is_published=1) OR EXISTS (SELECT 1 FROM articles a WHERE a.cover_media_id=m.id AND a.status='Published' AND a.published_at IS NOT NULL) OR EXISTS (SELECT 1 FROM certificates c WHERE c.image_media_id=m.id AND c.is_published=1))) OR (m.mime_type='application/pdf' AND EXISTS (SELECT 1 FROM certificates c WHERE c.pdf_media_id=m.id AND c.is_published=1))) LIMIT 1",id).first();if(!row||!row.blob_data)return fail(404,"MEDIA_NOT_FOUND","Public media not found");const isPdf=row.mime_type==="application/pdf";if(!isPdf&&!row.mime_type.startsWith("image/"))return fail(404,"MEDIA_NOT_FOUND","Public media not found");const headers={"Content-Type":row.mime_type,"Content-Length":String(row.blob_data.byteLength),"Cache-Control":"public, max-age=86400","X-Content-Type-Options":"nosniff","Content-Security-Policy":"default-src 'none'; sandbox"};if(isPdf)headers["Content-Disposition"]="inline";return new Response(row.blob_data,{headers:new Headers(headers)});}
  if(admin&&path==="/api/admin/dashboard"&&method==="GET"){if(!(await can("analytics.read"))&&!(await can("content.read")))return fail(403,"FORBIDDEN","Missing dashboard permission");
   const cutoff=new Date(Date.now()-30*86400000).toISOString();
   const todayStart=new Date(new Date().setUTCHours(0,0,0,0)).toISOString();
   const [row,recentSessions]=await Promise.all([
    q(
     "SELECT (SELECT COUNT(*) FROM projects WHERE is_published=1) AS projects,"+
     "(SELECT COUNT(*) FROM certificates WHERE is_published=1) AS certificates,"+
     "(SELECT COUNT(*) FROM followers WHERE status='active' AND consent_at IS NOT NULL) AS followers,"+
     "(SELECT COUNT(*) FROM followers WHERE status='active' AND consent_at IS NULL AND display_name IS NULL) AS guest_followers,"+
     "(SELECT COUNT(*) FROM comments WHERE status='pending') AS comments,"+
     "(SELECT COUNT(*) FROM articles WHERE status='Published') AS articles,"+
     "(SELECT COUNT(*) FROM followers) AS total_visitors,"+
     "(SELECT COUNT(*) FROM analytics_events) AS total_views,"+
     "(SELECT COUNT(DISTINCT session_hash) FROM analytics_events WHERE created_at>=?) AS today_visitors,"+
     "(SELECT COUNT(*) FROM analytics_events WHERE created_at>=?) AS analytics_events",
     todayStart,cutoff
    ).first(),
    q("SELECT event_type,path,country_code,LEFT(session_hash,10) AS session_short,created_at FROM analytics_events ORDER BY created_at DESC LIMIT 15").all()
   ]);
   return out({projects:Number(row?.projects||0),certificates:Number(row?.certificates||0),followers:Number(row?.followers||0),guest_followers:Number(row?.guest_followers||0),comments:Number(row?.comments||0),articles:Number(row?.articles||0),total_visitors:Number(row?.total_visitors||0),total_views:Number(row?.total_views||0),today_visitors:Number(row?.today_visitors||0),analytics_events:Number(row?.analytics_events||0),recent_sessions:recentSessions?.results||[]});
  }
  const runAiCommand=async(prompt,execute=true)=>{
   const stats=await q("SELECT (SELECT COUNT(*) FROM projects WHERE is_published=1) AS projects,(SELECT COUNT(*) FROM certificates WHERE is_published=1) AS certificates,(SELECT COUNT(*) FROM followers) AS visitors,(SELECT COUNT(*) FROM analytics_events) AS views,(SELECT COUNT(*) FROM daily_posts) AS diaries,(SELECT COUNT(*) FROM articles WHERE status='Published') AS articles").first();
   let aiReply=null,actionResult=null;
   if(env.GEMINI_API_KEY){
    try{
     const sys="أنت المساعد التنفيذي الذكي لمنظومة M.GH.AL. أجب بالعربية باحترافية واختصار. إذا طلب المستخدم إنشاء أو نشر محتوى (يومية، مقال، مشروع، مهارة)، أرجع JSON فقط بصيغة: {\"action\":\"create_diary|create_article|create_project|create_skill|reply\",\"title\":\"...\",\"body\":\"...\",\"slug\":\"...\",\"reply\":\"...\"}. الإحصائيات الحالية: "+JSON.stringify(stats);
     const gr=await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key="+encodeURIComponent(env.GEMINI_API_KEY),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({contents:[{role:"user",parts:[{text:sys+"\n\nطلب المالك: "+prompt}]}],generationConfig:{temperature:0.6}})});
     if(gr.ok){const gd=await gr.json();const raw=gd?.candidates?.[0]?.content?.parts?.[0]?.text||"";try{aiReply=JSON.parse(raw.replace(/```json|```/g,"").trim())}catch{aiReply={action:"reply",reply:raw}}}
    }catch{}
   }
   const lower=prompt.toLowerCase();
   const act=aiReply?.action||(lower.includes("مقال")||lower.includes("منشور")||lower.includes("article")?"create_article":lower.includes("يومية")||lower.includes("نشر")||lower.includes("diary")?"create_diary":lower.includes("مشروع")||lower.includes("project")?"create_project":lower.includes("مهارة")||lower.includes("skill")?"create_skill":"reply");
   const safeSlug=(s,p)=>(String(s||"").toLowerCase().replace(/[^a-z0-9-]+/g,"-").replace(/^-|-$/g,"")||(p+"-"+Date.now())).slice(0,95);
   if(execute&&act==="create_diary"){
    const title=(aiReply?.title||prompt.split(":").slice(1).join(":").trim()||prompt.slice(0,80)||"تحديث جديد من المساعد الذكي").slice(0,160);
    const body=(aiReply?.body||prompt).slice(0,4000);
    const slug=safeSlug(aiReply?.slug,"ai-diary"),id=crypto.randomUUID(),now=new Date().toISOString();
    await q("INSERT INTO daily_posts(id,slug,title,body,tag,is_story,is_reel,media_type,likes_count,created_at) VALUES(?,?,?,?,'تطوير',false,false,'image',0,?)",id,slug,title,body,now).run();
    actionResult={executed:"create_diary",id,slug,title};
   }else if(execute&&act==="create_article"){
    const title=(aiReply?.title||prompt.split(":").slice(1).join(":").trim()||prompt.slice(0,80)||"مقال تقني جديد").slice(0,160);
    const body=(aiReply?.body||prompt).slice(0,20000),excerpt=body.slice(0,220);
    const slug=safeSlug(aiReply?.slug,"ai-post"),id=crypto.randomUUID(),now=new Date().toISOString();
    await q("INSERT INTO articles(id,slug,locale,title,excerpt,body,status,published_at,author_id,created_at,updated_at) VALUES(?,?,'ar',?,?,?,'Published',?,?,?,?)",id,slug,title,excerpt,body,now,current.id,now,now).run();
    actionResult={executed:"create_article",id,slug,title};
   }else if(execute&&act==="create_project"){
    const title=(aiReply?.title||prompt.slice(0,80)).slice(0,140),slug=safeSlug(aiReply?.slug,"ai-proj"),id=crypto.randomUUID(),now=new Date().toISOString();
    await q("INSERT INTO projects(id,slug,name,name_ar,locale,short_description,short_description_ar,status,is_published,created_at,updated_at) VALUES(?,?,?,?,'ar',?,?,'In Progress',1,?,?)",id,slug,title,title,(aiReply?.body||title).slice(0,300),(aiReply?.body||title).slice(0,300),now,now).run();
    actionResult={executed:"create_project",id,slug,title};
   }else if(execute&&act==="create_skill"&&aiReply?.title){
    const title=aiReply.title.slice(0,80),id=crypto.randomUUID();
    await q("INSERT INTO skills(id,name,name_ar,locale,category,proficiency,sort_order,is_published) VALUES(?,?,?,'ar','AI & Engineering','advanced',99,1)",id,title,title).run();
    actionResult={executed:"create_skill",id,title};
   }
   const reply=aiReply?.reply||`تمت معالجة طلبك.\n• الزوار: ${stats?.visitors||0} (${stats?.views||0} مشاهدة)\n• المشاريع: ${stats?.projects||0} · المقالات: ${stats?.articles||0} · اليوميات: ${stats?.diaries||0}`;
   return {success:true,reply,actionResult,stats,geminiEnabled:!!env.GEMINI_API_KEY};
  };
  if(admin&&path==="/api/admin/ai-assistant"&&method==="POST"){
   try{
    const b=await json(),prompt=typeof b?.prompt==="string"?b.prompt.trim():"",execute=b?.execute!==false;
    if(!prompt||prompt.length>4000)return fail(400,"VALIDATION_ERROR","اكتب أمراً واضحاً للمساعد (حتى 4000 حرف).");
    return out(await runAiCommand(prompt,execute));
   }catch(err){
    return out({success:false,reply:"تعذر تنفيذ الإجراء بالكامل: "+(err?.message||"خطأ غير متوقع"),actionResult:null,geminiEnabled:!!env.GEMINI_API_KEY});
   }
  }
  if(admin&&path==="/api/admin/ai-schedules"){
   const loadTasks=async()=>{const r=await q("SELECT value_json FROM site_settings WHERE key='ai_scheduled_tasks' LIMIT 1").first();try{const arr=r?JSON.parse(r.value_json):[];return Array.isArray(arr)?arr:[]}catch{return[]}};
   const saveTasks=async(tasks)=>q("INSERT INTO site_settings(key,value_json,updated_at) VALUES('ai_scheduled_tasks',?,?) ON CONFLICT(key) DO UPDATE SET value_json=excluded.value_json,updated_at=excluded.updated_at",JSON.stringify(tasks),new Date().toISOString()).run();
   if(method==="GET")return out({data:await loadTasks()});
   if(method==="POST"){
    const b=await json(),tasks=await loadTasks();
    if(b?.action==="run_all"){
     const results=[];
     for(const t of tasks){
      if(!t.enabled)continue;
      try{const res=await runAiCommand(t.prompt,true);t.lastRunAt=new Date().toISOString();t.lastResult=res.actionResult?.title||res.reply.slice(0,120);results.push({id:t.id,title:t.title,ok:true,result:t.lastResult})}catch(e){t.lastRunAt=new Date().toISOString();t.lastResult="خطأ: "+(e?.message||"");results.push({id:t.id,title:t.title,ok:false,result:t.lastResult})}
     }
     await saveTasks(tasks);
     return out({success:true,ran:results.length,results,data:tasks});
    }
    if(b?.action==="toggle"&&b?.id){
     const item=tasks.find(x=>x.id===b.id);if(item)item.enabled=!item.enabled;
     await saveTasks(tasks);return out({success:true,data:tasks});
    }
    const title=typeof b?.title==="string"?b.title.trim().slice(0,120):"",prompt=typeof b?.prompt==="string"?b.prompt.trim().slice(0,1000):"";
    if(!title||!prompt)return fail(400,"VALIDATION_ERROR","أدخل عنوان المهمة والأمر المطلوب.");
    tasks.unshift({id:crypto.randomUUID(),title,prompt,cadence:"daily",enabled:true,lastRunAt:null,lastResult:null});
    await saveTasks(tasks);return out({success:true,data:tasks},201);
   }
   if(method==="DELETE"){
    const id=url.searchParams.get("id")||"";
    const tasks=(await loadTasks()).filter(x=>x.id!==id);
    await saveTasks(tasks);return out({success:true,data:tasks});
   }
  }
  if(admin&&path==="/api/admin/followers"&&method==="GET"){if(!(await can("followers.read"))&&!(await can("analytics.read")))return fail(403,"FORBIDDEN","Missing followers.read permission");const rows=await q("SELECT id,COALESCE(display_name,'زائر مجهول') display_name,status,verified_at,consent_at,created_at,unsubscribed_at,CASE WHEN consent_at IS NULL THEN 1 ELSE 0 END is_guest FROM followers WHERE consent_at IS NOT NULL OR (status='active' AND consent_at IS NULL AND display_name IS NULL) ORDER BY created_at DESC LIMIT 200").all();return out({data:rows.results});}
  if(admin&&path.startsWith("/api/admin/followers/")&&method==="PATCH"){
   if(!(await can("followers.manage")))return fail(403,"FORBIDDEN","Missing followers.manage permission");const id=path.split("/").pop(),b=await json();if(!["active","unsubscribed","blocked"].includes(b?.status))return fail(400,"VALIDATION_ERROR","Invalid follower status");const row=await q("WITH prior AS (SELECT id,status FROM followers WHERE id=? FOR UPDATE), updated AS (UPDATE followers AS target SET status=?,unsubscribed_at=CASE WHEN ?='unsubscribed' THEN ? ELSE target.unsubscribed_at END FROM prior WHERE target.id=prior.id RETURNING target.id,target.status), audited AS (INSERT INTO audit_logs(id,actor_user_id,action,resource_type,resource_id,before_json,after_json) SELECT ?,?,'status_change','followers',updated.id,to_jsonb(prior)::text,to_jsonb(updated)::text FROM prior JOIN updated ON updated.id=prior.id RETURNING id) SELECT id,status FROM updated",id,b.status,b.status,new Date().toISOString(),crypto.randomUUID(),current.id).first();if(!row)return fail(404,"NOT_FOUND","Follower not found");return out(row);
  }
  if(path==="/api/public/contact-messages"&&method==="POST"){
   const b=await json();
   if(!b||Object.keys(b).some(key=>!["name","email","subject","message","locale","website","consent"].includes(key)))return fail(400,"VALIDATION_ERROR","Invalid contact message payload");
   const name=typeof b.name==="string"?b.name.trim():"",email=typeof b.email==="string"?b.email.trim().toLowerCase():"",subject=typeof b.subject==="string"?b.subject.trim():"",message=typeof b.message==="string"?b.message.trim():"",locale=b.locale==="en"?"en":"ar";
   if(typeof b.website==="string"&&b.website.trim())return out({success:true},201);
   if(name.length<2||name.length>80||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||email.length>160||subject.length<3||subject.length>120||message.length<10||message.length>4000||b.consent!==true||!["ar","en"].includes(b.locale))return fail(400,"VALIDATION_ERROR","Please provide valid contact details and consent");
   const now=Date.now(),window=Math.floor(now/600000),ip=request.headers.get("X-Client-IP")||"unknown",rateKey="rl:contact:"+await hash(ip)+":"+window;
   const attempts=await q("INSERT INTO site_settings(key,value_json,updated_at) VALUES(?,?,?) ON CONFLICT(key) DO UPDATE SET value_json=CAST(CAST(site_settings.value_json AS INTEGER)+1 AS TEXT),updated_at=excluded.updated_at RETURNING value_json",rateKey,"1",new Date(now).toISOString()).first();
   if(Number(attempts?.value_json||0)>3)return fail(429,"CONTACT_RATE_LIMITED","Too many messages. Please try again later.");
   const id=crypto.randomUUID(),createdAt=new Date().toISOString();
   await q("INSERT INTO contact_messages(id,sender_name,sender_email,subject,message,locale,status,consent_at,created_at,updated_at) VALUES(?,?,?,?,?,?, 'new',?,?,?)",id,name,email,subject,message,locale,createdAt,createdAt,createdAt).run();
   return out({success:true,id,message:locale==="ar"?"تم استلام رسالتك بنجاح.":"Your message has been received."},201);
  }
  if(admin&&path==="/api/admin/contact-messages"&&method==="GET"){
   if(!(await can("contact_messages.read")))return fail(403,"FORBIDDEN","Missing contact inbox permission");
   const status=url.searchParams.get("status"),allowed=["new","read","replied","archived"];
   if(status&&!allowed.includes(status))return fail(400,"VALIDATION_ERROR","Invalid message status");
   const rows=status?await q("SELECT id,sender_name,sender_email,subject,message,locale,status,consent_at,admin_note,created_at,updated_at FROM contact_messages WHERE status=? ORDER BY created_at DESC LIMIT 200",status).all():await q("SELECT id,sender_name,sender_email,subject,message,locale,status,consent_at,admin_note,created_at,updated_at FROM contact_messages ORDER BY created_at DESC LIMIT 200").all();
   const unread=await q("SELECT COUNT(*) n FROM contact_messages WHERE status='new'").first();
   return out({data:rows.results,total:rows.results.length,unread:Number(unread?.n||0)});
  }
  if(admin&&path.startsWith("/api/admin/contact-messages/")&&method==="PATCH"){
   if(!(await can("contact_messages.manage")))return fail(403,"FORBIDDEN","Missing contact inbox management permission");
   const id=path.split("/").pop(),b=await json();
   if(!id||!b||Object.keys(b).some(key=>!["status","admin_note"].includes(key))||(!["new","read","replied","archived"].includes(b.status)&&b.status!==undefined)||(b.admin_note!==undefined&&(typeof b.admin_note!=="string"||b.admin_note.length>2000)))return fail(400,"VALIDATION_ERROR","Invalid message update");
   const prior=await q("SELECT id,status,admin_note FROM contact_messages WHERE id=?",id).first();
   if(!prior)return fail(404,"NOT_FOUND","Contact message not found");
   const status=b.status??prior.status,note=b.admin_note??prior.admin_note,now=new Date().toISOString();
   const row=await q("WITH before_row AS (SELECT id,status,admin_note FROM contact_messages WHERE id=? FOR UPDATE), updated AS (UPDATE contact_messages AS target SET status=?,admin_note=?,updated_at=? FROM before_row WHERE target.id=before_row.id RETURNING target.id,target.status,target.admin_note,target.updated_at), audited AS (INSERT INTO audit_logs(id,actor_user_id,action,resource_type,resource_id,before_json,after_json) SELECT ?,?,'update','contact_messages',updated.id,to_jsonb(before_row)::text,to_jsonb(updated)::text FROM before_row JOIN updated ON updated.id=before_row.id RETURNING id) SELECT id,status,admin_note,updated_at FROM updated",id,status,note,now,crypto.randomUUID(),current.id).first();
   if(!row)return fail(409,"CONTACT_MESSAGE_CONFLICT","The message changed concurrently; reload and retry");
   return out(row);
  }
  if(admin&&path==="/api/admin/comments"&&method==="GET"){if(!(await can("comments.read"))&&!(await can("content.read")))return fail(403,"FORBIDDEN","Missing comments.read permission");const rows=await q("SELECT c.id,c.article_id,c.follower_id,c.body,c.status,c.created_at,a.title article_title FROM comments c JOIN articles a ON a.id=c.article_id ORDER BY c.created_at DESC LIMIT 100").all();return out({data:rows.results});}
  if(admin&&path.startsWith("/api/admin/comments/")&&method==="PATCH"){if(!(await can("comments.moderate")))return fail(403,"FORBIDDEN","Missing comments.moderate permission");const id=path.split("/").pop(),b=await json();if(!["approved","rejected","spam"].includes(b?.status))return fail(400,"VALIDATION_ERROR","Invalid moderation status");const r=await q("WITH prior AS (SELECT id,status FROM comments WHERE id=? AND status='pending' FOR UPDATE), updated AS (UPDATE comments AS target SET status=? FROM prior WHERE target.id=prior.id AND target.status='pending' RETURNING target.id,target.status), audited AS (INSERT INTO audit_logs(id,actor_user_id,action,resource_type,resource_id,before_json,after_json) SELECT ?,?,'moderate','comments',updated.id,to_jsonb(prior)::text,to_jsonb(updated)::text FROM prior JOIN updated ON updated.id=prior.id RETURNING id) SELECT id,status FROM updated",id,b.status,crypto.randomUUID(),current.id).first();if(!r)return fail(404,"NOT_FOUND","Pending comment not found");return out(r);}
  if(admin&&path==="/api/admin/analytics"&&method==="GET"){if(!(await can("analytics.read")))return fail(403,"FORBIDDEN","Missing analytics.read permission");const days=Math.max(1,Math.min(90,Number(url.searchParams.get("days")||30)));const rows=await q("SELECT CAST(CAST(created_at AS TIMESTAMPTZ) AS DATE) AS event_day,event_type,COUNT(*) count,COUNT(DISTINCT session_hash) visitors FROM analytics_events WHERE created_at>=? GROUP BY CAST(CAST(created_at AS TIMESTAMPTZ) AS DATE),event_type ORDER BY event_day DESC",new Date(Date.now()-days*86400000).toISOString()).all();return out({days,data:rows.results});}
  if(path.startsWith("/api/public/")&&method==="GET"){
   const name=path.split("/")[3],tables={
    identity:["identity_profiles","is_published=1"],
    education:["education","is_published=1"],
    skills:["skills","is_published=1"],
    projects:["projects","is_published=1 AND status!='Archived'"],
    certificates:["certificates","is_published=1"],
    achievements:["achievements","is_published=1"],
    technologies:["technologies","is_published=1 AND archived=0"],
    organizations:["organizations","is_published=1"],
    organization_repositories:["organization_repositories","is_published=1 AND archived=0"],
    institutions:["institutions","is_published=1"],
    institution_people:["institution_people","is_published=1"],
    institution_repositories:["institution_repositories","is_published=1"],
    resume_sections:["resume_sections","is_published=1"],
    profile_links:["profile_links","is_published=1"],
    learning_progress:["learning_progress","is_published=1"],
    credly_skill_wallet:["credly_skill_wallet","is_published=1"]
   };
   const cfg=tables[name];if(!cfg)return fail(404,"RESOURCE_NOT_FOUND","Unknown resource");
   const locale=url.searchParams.get("locale")==="ar"?"ar":"en";
   const hasLocaleParam=url.searchParams.has("locale");
   const cols={
    identity:"id,locale,full_name,professional_title,headline,biography,location,avatar_media_id,avatar_url,alternate_names,updated_at",
    education:"id,institution,institution_ar,degree,degree_ar,field_of_study,field_of_study_ar,location,start_date,end_date,status,description,description_ar,institution_id,sort_order",
    skills:"id,name,locale,category,proficiency,sort_order",
    technologies:"id,name,category,logo_url,website_url",
    projects:"id,slug,name,locale,short_description,description,status,repository_url,live_url,readme_url,repository_owner,repository_name,category,category_ar,stack_json,division,evidence_level,ownership_type,cover_media_id,started_at,completed_at,sort_order,created_at,updated_at",
    certificates:"id,slug,title,title_ar,title_en,issuer,issuer_ar,issuer_en,category,credential_id,issued_at,expires_at,verification_url,image_media_id,pdf_media_id,qr_url,description,description_ar,description_en,badge_image_url,source_file_url,preview_image_url,tags_ar,tags_en,badge_skills_ar,badge_skills_en,trainer,program,credential_kind,platform_date,team_name,project_name,source_key,provider_key,display_date_ar,display_date_en,sort_order,created_at,updated_at",
    achievements:"id,slug,title,title_ar,title_en,description,description_ar,description_en,achieved_at,related_project_id,media_id,sort_order",
    organizations:"id,slug,name_en,name_ar,tagline_en,tagline_ar,description_en,description_ar,mission_en,mission_ar,github_url,website_url,logo_url,focus_en,focus_ar,public_repository_count,project_count,sort_order,updated_at",
    organization_repositories:"id,organization_id,repository_owner,repository_name,product_name_en,product_name_ar,repository_url,readme_url,category_en,category_ar,description_en,description_ar,status_en,status_ar,note_en,note_ar,default_branch,visibility,stack_json,image_url,image_alt_en,linked_project_id,source_url,sort_order,updated_at",
    institutions:"id,slug,kind,name_en,name_ar,description_en,description_ar,location_en,location_ar,website_url,github_url,ror_identifier,logo_url,sort_order,updated_at",
    institution_people:"id,institution_id,person_name_en,person_name_ar,role_en,role_ar,relation_type,sort_order",
    institution_repositories:"id,institution_id,repository_owner,repository_name,product_name_en,product_name_ar,repository_url,readme_url,description_en,description_ar,stack_json,sort_order",
    resume_sections:"id,section_key,locale,title,subtitle,body,content_json,source_url,sort_order,updated_at",
    profile_links:"id,platform,label_en,label_ar,url,sort_order",
    learning_progress:"id,name_ar,name_en,progress_percent,duration,difficulty,course_url,sort_order,updated_at",
    credly_skill_wallet:"id,name_en,name_ar,source_url,source_kind,sort_order"
   };
   const publicOrder={identity:"updated_at DESC",education:"sort_order ASC",skills:"sort_order ASC",projects:"sort_order ASC",certificates:"sort_order ASC",achievements:"sort_order ASC",technologies:"name ASC",organizations:"sort_order ASC",organization_repositories:"sort_order ASC",institutions:"sort_order ASC",institution_people:"sort_order ASC",institution_repositories:"sort_order ASC",resume_sections:"sort_order ASC",profile_links:"sort_order ASC",learning_progress:"sort_order ASC",credly_skill_wallet:"sort_order ASC"};
   if(name==="projects"){
    const sql="SELECT id,slug,CASE WHEN ?='ar' THEN COALESCE(NULLIF(name_ar,''),name) ELSE name END AS name,locale,CASE WHEN ?='ar' THEN COALESCE(NULLIF(short_description_ar,''),short_description) ELSE short_description END AS short_description,CASE WHEN ?='ar' THEN COALESCE(NULLIF(description_ar,''),description) ELSE description END AS description,status,repository_url,live_url,readme_url,repository_owner,repository_name,category,category_ar,stack_json,division,evidence_level,ownership_type,cover_media_id,started_at,completed_at,sort_order,created_at,updated_at FROM projects WHERE is_published=1 AND status!='Archived' ORDER BY sort_order ASC LIMIT 100";
    const rows=await q(sql,locale,locale,locale).all();
    return out({data:rows.results,total:rows.results.length,locale});
   }
   if(name==="certificates"&&hasLocaleParam){
    const sql="SELECT id,slug,CASE WHEN ?='ar' THEN COALESCE(NULLIF(title_ar,''),title) ELSE COALESCE(NULLIF(title_en,''),title) END AS title,CASE WHEN ?='ar' THEN COALESCE(NULLIF(issuer_ar,''),issuer) ELSE COALESCE(NULLIF(issuer_en,''),issuer) END AS issuer,category,credential_id,issued_at,expires_at,verification_url,image_media_id,pdf_media_id,qr_url,CASE WHEN ?='ar' THEN COALESCE(NULLIF(description_ar,''),description) ELSE COALESCE(NULLIF(description_en,''),description) END AS description,badge_image_url,source_file_url,preview_image_url,tags_ar,tags_en,badge_skills_ar,badge_skills_en,trainer,program,credential_kind,platform_date,team_name,project_name,source_key,provider_key,display_date_ar,display_date_en,sort_order,created_at,updated_at FROM certificates WHERE is_published=1 ORDER BY sort_order ASC LIMIT 100";
    const rows=await q(sql,locale,locale,locale).all();
    return out({data:rows.results,total:rows.results.length,locale});
   }
   if(name==="education"&&hasLocaleParam){
    const sql="SELECT id,CASE WHEN ?='ar' THEN COALESCE(NULLIF(institution_ar,''),institution) ELSE institution END AS institution,CASE WHEN ?='ar' THEN COALESCE(NULLIF(degree_ar,''),degree) ELSE degree END AS degree,CASE WHEN ?='ar' THEN COALESCE(NULLIF(field_of_study_ar,''),field_of_study) ELSE field_of_study END AS field_of_study,location,start_date,end_date,status,CASE WHEN ?='ar' THEN COALESCE(NULLIF(description_ar,''),description) ELSE description END AS description,institution_id,sort_order FROM education WHERE is_published=1 ORDER BY sort_order ASC LIMIT 100";
    const rows=await q(sql,locale,locale,locale,locale).all();
    return out({data:rows.results,total:rows.results.length,locale});
   }
   if(name==="achievements"&&hasLocaleParam){
    const sql="SELECT id,slug,CASE WHEN ?='ar' THEN COALESCE(NULLIF(title_ar,''),title) ELSE COALESCE(NULLIF(title_en,''),title) END AS title,CASE WHEN ?='ar' THEN COALESCE(NULLIF(description_ar,''),description) ELSE COALESCE(NULLIF(description_en,''),description) END AS description,achieved_at,related_project_id,media_id,sort_order FROM achievements WHERE is_published=1 ORDER BY sort_order ASC LIMIT 100";
    const rows=await q(sql,locale,locale).all();
    return out({data:rows.results,total:rows.results.length,locale});
   }
   const sql="SELECT "+cols[name]+" FROM "+cfg[0]+" WHERE "+cfg[1]+" ORDER BY "+publicOrder[name]+" LIMIT 100";
   const rows=await q(sql).all();return out({data:rows.results,total:rows.results.length,locale:hasLocaleParam?locale:undefined});
  }
  return fail(404,"NOT_FOUND","Route not found");
 }
};