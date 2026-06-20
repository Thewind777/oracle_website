import fs from 'fs';
const creds = fs.readFileSync('c:/Users/moaidaimbot/Downloads/oracle-marketing-libya-6373a64d06de.json', 'utf8');
console.log(Buffer.from(creds).toString('base64'));