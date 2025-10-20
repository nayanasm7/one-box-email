import axios from 'axios';
const SLACK_WEBHOOK = process.env.SLACK_WEBHOOK!;
export const notifySlack = async (email: any) => {
await axios.post(SLACK_WEBHOOK, { text: `New Interested email from ${email.from}: ${email.subject}` });
};