import express from 'express';
import bodyParser from 'body-parser';
import { searchEmails } from './email/emailIndexer';
import { categorizeEmail } from './ai/categorizer';


const app = express();
app.use(bodyParser.json());


app.get('/emails/search', async (req, res) => {
const query = req.query.q as string;
const results = await searchEmails(query);
res.json(results);
});


app.post('/emails/categorize', async (req, res) => {
const { body } = req.body;
const category = await categorizeEmail(body);
res.json({ category });
});


app.listen(4000, () => {
console.log('Backend running on port 4000');
});