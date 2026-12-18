import { google } from 'googleapis';
import { get, run } from './db.js';
import { encrypt, decrypt } from './security.js';
import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
dotenv.config();

const SCOPES = ['openid', 'email', 'profile', 'https://www.googleapis.com/auth/drive.file'];
export function googleConfigured() { return Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET && process.env.GOOGLE_REDIRECT_URI); }
export function makeOAuthClient() {
 if (!googleConfigured()) throw new Error('Google Drive OAuth is not configured yet. Add Google Client ID, Client Secret and Redirect URI in .env.');
 return new google.auth.OAuth2(process.env.GOOGLE_CLIENT_ID, process.env.GOOGLE_CLIENT_SECRET, process.env.GOOGLE_REDIRECT_URI);
}
export function authorizationUrl(state) {
 const client = makeOAuthClient();
 return client.generateAuthUrl({ access_type: 'offline', prompt: 'consent', include_granted_scopes: true, scope: SCOPES, state });
}
export async function saveGoogleTokens(userId, tokens) {
 const old = get('SELECT encrypted_tokens FROM drive_connections WHERE user_id=?', userId);
 if (!tokens.refresh_token && old) tokens.refresh_token = JSON.parse(decrypt(old.encrypted_tokens)).refresh_token;
 const payload = encrypt(JSON.stringify(tokens));
 run(`INSERT INTO drive_connections(user_id,encrypted_tokens) VALUES(?,?)
 ON CONFLICT(user_id) DO UPDATE SET encrypted_tokens=excluded.encrypted_tokens`, userId, payload);
}
export function driveClientForUser(userId) {
 const row = get('SELECT encrypted_tokens FROM drive_connections WHERE user_id=?', userId);
 if (!row) throw new Error('Google Drive is not connected for this account.');
 const client = makeOAuthClient(); client.setCredentials(JSON.parse(decrypt(row.encrypted_tokens)));
 client.on('tokens', async tokens => {
   try { await saveGoogleTokens(userId, tokens); } catch (e) { console.error('Could not refresh Drive token:', e.message); }
 });
 return google.drive({ version: 'v3', auth: client });
}
export async function setDriveAccount(userId, tokens, googleEmail) {
 await saveGoogleTokens(userId, tokens);
 const drive = driveClientForUser(userId);
 const root = await createOrFindFolder(drive, 'AP Legal Space', 'root');
 run(`UPDATE drive_connections SET root_folder_id=?, google_email=?, connected_at=CURRENT_TIMESTAMP WHERE user_id=?`, root, googleEmail || null, userId);
 return root;
}
export async function createOrFindFolder(drive, name, parentId='root') {
 const q = parentId === 'root'
   ? `name='${escapeQ(name)}' and mimeType='application/vnd.google-apps.folder' and 'root' in parents and trashed=false`
   : `name='${escapeQ(name)}' and mimeType='application/vnd.google-apps.folder' and '${escapeQ(parentId)}' in parents and trashed=false`;
 const found = await drive.files.list({ q, pageSize: 10, fields: 'files(id,name)' });
 if (found.data.files?.length) return found.data.files[0].id;
 const created = await drive.files.create({ requestBody: { name, mimeType: 'application/vnd.google-apps.folder', ...(parentId !== 'root' ? { parents:[parentId] } : {}) }, fields:'id' });
 return created.data.id;
}
function escapeQ(v) { return String(v).replace(/\\/g,'\\\\').replace(/'/g,"\\'"); }
export async function ensureClientFolder(userId, clientId, clientName) {
 const drive = driveClientForUser(userId); const c = get('SELECT drive_folder_id FROM clients WHERE id=? AND user_id=?', clientId, userId);
 if (c?.drive_folder_id) return c.drive_folder_id;
 const root = get('SELECT root_folder_id FROM drive_connections WHERE user_id=?', userId)?.root_folder_id;
 const parent = root || await createOrFindFolder(drive,'AP Legal Space');
 const id = await createOrFindFolder(drive, safeName(clientName), parent);
 run('UPDATE clients SET drive_folder_id=? WHERE id=? AND user_id=?', id, clientId, userId); return id;
}
export async function ensureCaseFolder(userId, caseId) {
 const row = get(`SELECT c.drive_folder_id,c.title,c.client_id,cl.name AS client_name,cl.drive_folder_id AS client_folder
 FROM cases c JOIN clients cl ON cl.id=c.client_id WHERE c.id=? AND c.user_id=?`, caseId, userId);
 if (!row) throw new Error('Case not found.'); if (row.drive_folder_id) return row.drive_folder_id;
 const parent = await ensureClientFolder(userId,row.client_id,row.client_name);
 const drive = driveClientForUser(userId); const id = await createOrFindFolder(drive, safeName(row.title), parent);
 run('UPDATE cases SET drive_folder_id=? WHERE id=? AND user_id=?', id,caseId,userId); return id;
}
function safeName(v) { return String(v || 'Untitled').replace(/[\\/:*?"<>|]/g,'-').slice(0,90); }
export async function uploadToDrive(userId, file, caseId, clientId) {
 const drive = driveClientForUser(userId); let parent;
 if (caseId) parent = await ensureCaseFolder(userId,caseId);
 else if (clientId) parent = await ensureClientFolder(userId,clientId,get('SELECT name FROM clients WHERE id=? AND user_id=?',clientId,userId)?.name || 'Client Files');
 else {
   parent = get('SELECT root_folder_id FROM drive_connections WHERE user_id=?',userId)?.root_folder_id;
   if (!parent) parent = await createOrFindFolder(drive,'AP Legal Space');
 }
 const response = await drive.files.create({ requestBody:{ name:file.originalname, mimeType:file.mimetype, parents:[parent] }, media:{ mimeType:file.mimetype, body:BufferToStream(file.buffer) }, fields:'id,name,mimeType,size,webViewLink' });
 return { id:response.data.id, name:response.data.name, mimeType:response.data.mimeType, size:Number(response.data.size || file.size), webViewLink:response.data.webViewLink || null };
}
import { Readable } from 'node:stream';
function BufferToStream(buffer) { return Readable.from([buffer]); }
export async function downloadFromDrive(userId, fileId, res, filename, mimeType) {
 const drive = driveClientForUser(userId);
 const result = await drive.files.get({ fileId, alt:'media' }, { responseType:'stream' });
 res.setHeader('Content-Type',mimeType || 'application/octet-stream');
 res.setHeader('Content-Disposition',`attachment; filename*=UTF-8''${encodeURIComponent(filename || 'document')}`);
 result.data.on('error',err=>{ console.error('Drive download stream:',err.message); if(!res.headersSent) res.status(502).end('Drive download failed'); });
 result.data.pipe(res);
}
export async function getDriveFileStream(userId,fileId) { const drive=driveClientForUser(userId); const result=await drive.files.get({fileId,alt:'media'},{responseType:'stream'}); return result.data; }
export async function backupRecordsToDrive(userId, jsonText) { const drive=driveClientForUser(userId); const root=get('SELECT root_folder_id FROM drive_connections WHERE user_id=?',userId)?.root_folder_id; const backupFolder=await createOrFindFolder(drive,'Backups',root||'root'); const name=`APLS-backup-${new Date().toISOString().replace(/[:.]/g,'-')}.json`; const stream=BufferToStream(Buffer.from(jsonText,'utf8')); const result=await drive.files.create({requestBody:{name,mimeType:'application/json',parents:[backupFolder]},media:{mimeType:'application/json',body:stream},fields:'id,name,webViewLink'}); return result.data; }
export async function deleteDriveFile(userId,fileId) { const drive=driveClientForUser(userId); await drive.files.delete({fileId}); }
export async function disconnectDrive(userId) {
 const row=get('SELECT encrypted_tokens FROM drive_connections WHERE user_id=?',userId);
 if(row) { try { const tokens=JSON.parse(decrypt(row.encrypted_tokens)); if(tokens.refresh_token) { const c=makeOAuthClient(); await c.revokeToken(tokens.refresh_token); } } catch(e) { console.warn('Drive revoke skipped:',e.message); } }
 run('DELETE FROM drive_connections WHERE user_id=?',userId);
}
