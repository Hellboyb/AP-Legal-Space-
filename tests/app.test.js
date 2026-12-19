import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';

const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'apls-test-'));
process.env.NODE_ENV='test';process.env.DB_PATH=path.join(tmp,'test.sqlite');process.env.UPLOAD_DIR=path.join(tmp,'uploads');process.env.LOCAL_FILE_STORAGE='true';process.env.REQUIRE_GOOGLE_DRIVE='false';process.env.JWT_SECRET=crypto.randomBytes(32).toString('hex');process.env.ENCRYPTION_KEY=crypto.randomBytes(32).toString('hex');process.env.APP_ORIGINS='http://localhost';
const {app}=await import('../server/index.js');
const server=app.listen(0);await new Promise(r=>server.once('listening',r));const base=`http://127.0.0.1:${server.address().port}`;
async function call(route,{token,method='GET',body,form}={}){const headers={};if(token)headers.Authorization=`Bearer ${token}`;if(body){headers['Content-Type']='application/json';}const res=await fetch(base+route,{method,headers,body:form|| (body?JSON.stringify(body):undefined)});const type=res.headers.get('content-type')||'';return {status:res.status,data:type.includes('application/json')?await res.json():await res.text()};}

test('health endpoint responds',async()=>{const r=await call('/api/health');assert.equal(r.status,200);assert.equal(r.data.ok,true);});

test('register, create records, and enforce user isolation',async()=>{
 const a=await call('/api/auth/register',{method:'POST',body:{name:'Lawyer A',email:'lawyer-a@example.com',password:'A-Strong-Password-2026'}});assert.equal(a.status,201);const ta=a.data.token;
 const b=await call('/api/auth/register',{method:'POST',body:{name:'Lawyer B',email:'lawyer-b@example.com',password:'B-Strong-Password-2026'}});assert.equal(b.status,201);const tb=b.data.token;
 const c=await call('/api/clients',{token:ta,method:'POST',body:{name:'Test Client',email:'client@example.com'}});assert.equal(c.status,201);const cid=c.data.client.id;
 const own=await call('/api/clients',{token:ta});assert.equal(own.data.clients.length,1);
 const other=await call('/api/clients',{token:tb});assert.equal(other.data.clients.length,0);
 const cs=await call('/api/cases',{token:ta,method:'POST',body:{clientId:cid,title:'Test Matter',status:'Open'}});assert.equal(cs.status,201);
 const forbidden=await call('/api/cases',{token:tb,method:'POST',body:{clientId:cid,title:'Should not be allowed'}});assert.equal(forbidden.status,404);
 const dash=await call('/api/dashboard',{token:ta});assert.equal(dash.data.stats.clients,1);assert.equal(dash.data.stats.cases,1);
});

test('unauthenticated API request is rejected',async()=>{const r=await call('/api/clients');assert.equal(r.status,401);});

test('local upload can be uploaded and downloaded',async()=>{
 const a=await call('/api/auth/register',{method:'POST',body:{name:'File Tester',email:'file-tester@example.com',password:'File-Tester-Strong-2026'}});const token=a.data.token;
 const form=new FormData();form.append('file',new Blob(['AP Legal Space test file'],{type:'text/plain'}),'test.txt');
 const res=await fetch(base+'/api/documents/upload',{method:'POST',headers:{Authorization:`Bearer ${token}`},body:form});assert.equal(res.status,201);const d=await res.json();
 const getRes=await fetch(base+`/api/documents/${d.document.id}/download`,{headers:{Authorization:`Bearer ${token}`}});assert.equal(getRes.status,200);assert.equal(await getRes.text(),'AP Legal Space test file');
});

test.after(()=>{server.close();fs.rmSync(tmp,{recursive:true,force:true});});


test('audio/video attachments can be sent in a private conversation',async()=>{
 const a=await call('/api/auth/register',{method:'POST',body:{name:'Media Sender',email:'media-sender@example.com',password:'Media-Sender-Strong-2026'}});assert.equal(a.status,201);const ta=a.data.token;
 const b=await call('/api/auth/register',{method:'POST',body:{name:'Media Recipient',email:'media-recipient@example.com',password:'Media-Recipient-Strong-2026'}});assert.equal(b.status,201);const tb=b.data.token;
 const contact=await call('/api/contacts',{token:ta,method:'POST',body:{email:'media-recipient@example.com'}});assert.equal(contact.status,201);
 const conversation=await call('/api/messages/conversations',{token:ta,method:'POST',body:{userId:b.data.user.id}});assert.equal(conversation.status,201);const cid=conversation.data.conversationId;
 const form=new FormData();form.append('file',new Blob(['fake-mp4-media'],{type:'video/mp4'}),'sample.mp4');
 const sent=await fetch(base+`/api/messages/${cid}/upload`,{method:'POST',headers:{Authorization:`Bearer ${ta}`},body:form});assert.equal(sent.status,201);const sentData=await sent.json();assert.equal(sentData.message.attachment_name,'sample.mp4');assert.equal(sentData.message.attachment_mime,'video/mp4');
 const inbox=await call(`/api/messages/${cid}`,{token:tb});assert.equal(inbox.status,200);assert.equal(inbox.data.messages.length,1);assert.equal(inbox.data.messages[0].document_id,sentData.message.document_id);
 const download=await fetch(base+`/api/documents/${sentData.message.document_id}/download`,{headers:{Authorization:`Bearer ${tb}`}});assert.equal(download.status,200);assert.equal(await download.text(),'fake-mp4-media');
});
