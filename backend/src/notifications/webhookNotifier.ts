import axios from 'axios';
const WEBHOOK_URL = process.env.WEBHOOK_URL!;
export const notifyWebhook = async (email: any) => {
await axios.post(WEBHOOK_URL, email);
};