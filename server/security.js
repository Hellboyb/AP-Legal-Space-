import crypto from 'node:crypto';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET || 'development-only-change-this-secret-now';
if (process.env.NODE_ENV === 'production' && (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 40)) throw new Error('Set a unique JWT_SECRET (40+ characters) in production.');
function encryptionKey() {
 const raw = process.env.ENCRYPTION_KEY || '';
 if (!/^[a-fA-F0-9]{64}$/.test(raw)) {
   if (process.env.NODE_ENV === 'production') throw new Error('ENCRYPTION_KEY must be 64 hexadecimal characters in production.');
   return crypto.createHash('sha256').update('local-development-only-key-change-before-deployment').digest();
 }
 return Buffer.from(raw, 'hex');
}
export function encrypt(value) {
 const iv = crypto.randomBytes(12); const cipher = crypto.createCipheriv('aes-256-gcm', encryptionKey(), iv);
 const encrypted = Buffer.concat([cipher.update(String(value), 'utf8'), cipher.final()]);
 return [iv.toString('base64'), cipher.getAuthTag().toString('base64'), encrypted.toString('base64')].join('.');
}
export function decrypt(payload) {
 const [ivB64, tagB64, dataB64] = String(payload).split('.');
 const decipher = crypto.createDecipheriv('aes-256-gcm', encryptionKey(), Buffer.from(ivB64, 'base64'));
 decipher.setAuthTag(Buffer.from(tagB64, 'base64'));
 return Buffer.concat([decipher.update(Buffer.from(dataB64, 'base64')), decipher.final()]).toString('utf8');
}
export function createToken(user) { return jwt.sign({ sub: user.id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '12h', issuer: 'ap-legal-space' }); }
export function verifyToken(token) { return jwt.verify(token, JWT_SECRET, { issuer: 'ap-legal-space' }); }
export function signState(payload) { return jwt.sign(payload, JWT_SECRET, { expiresIn: '10m', issuer: 'apls-drive-oauth' }); }
export function verifyState(token) { return jwt.verify(token, JWT_SECRET, { issuer: 'apls-drive-oauth' }); }
export function authRequired(req, res, next) {
 const value = req.headers.authorization || '';
 const token = value.startsWith('Bearer ') ? value.slice(7) : '';
 if (!token) return res.status(401).json({ error: 'Please sign in to continue.' });
 try { req.user = verifyToken(token); next(); }
 catch { return res.status(401).json({ error: 'Your session expired. Please sign in again.' }); }
}
export function asyncRoute(fn) { return (req,res,next) => Promise.resolve(fn(req,res,next)).catch(next); }
