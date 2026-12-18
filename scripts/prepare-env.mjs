import fs from 'node:fs';
import crypto from 'node:crypto';
const target='.env';
if(fs.existsSync(target)){console.log('.env already exists. Keeping your current settings.');process.exit(0);}
let text=fs.readFileSync('.env.example','utf8');
text=text.replace('CHANGE_ME_generate_a_long_random_secret_at_least_32_characters',crypto.randomBytes(48).toString('base64url'));
text=text.replace('CHANGE_ME_64_hex_characters_for_AES_256',crypto.randomBytes(32).toString('hex'));
fs.writeFileSync(target,text,{mode:0o600});
console.log('Created .env with fresh local secrets. Google OAuth credentials can be added later.');
