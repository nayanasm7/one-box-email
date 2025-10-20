import Imap from 'imap';
import { simpleParser } from 'mailparser';
import { indexEmail } from './emailIndexer';
import dotenv from 'dotenv';
dotenv.config();


interface Account { user: string; password: string; host: string; port: number; tls: boolean; }


const accounts: Account[] = [
{ user: process.env.EMAIL_1!, password: process.env.PASSWORD_1!, host: process.env.HOST_1!, port: 993, tls: true },
{ user: process.env.EMAIL_2!, password: process.env.PASSWORD_2!, host: process.env.HOST_2!, port: 993, tls: true }
];


accounts.forEach(account => {
const imap = new Imap(account);
function openInbox(cb: any) { imap.openBox('INBOX', true, cb); }
imap.once('ready', function () {
openInbox(function (err: any, box: any) {
if (err) throw err;
imap.on('mail', function () {
const f = imap.seq.fetch(box.messages.total + ':*', { bodies: '', struct: true });
f.on('message', function (msg, seqno) {
msg.on('body', function (stream) {
simpleParser(stream, async (err, parsed) => {
if (err) console.error(err);
else await indexEmail(parsed, account.user);
});
});
});
});
});
});
imap.connect();
});