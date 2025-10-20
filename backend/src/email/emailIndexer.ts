import { Client } from '@elastic/elasticsearch';
const client = new Client({ node: 'http://elasticsearch:9200' });


export const indexEmail = async (email: any, account: string) => {
await client.index({
index: 'emails',
document: {
subject: email.subject,
from: email.from?.text,
to: email.to?.text,
body: email.text,
folder: 'INBOX',
account,
date: email.date,
},
});
};


export const searchEmails = async (query: string) => {
const { hits } = await client.search({
index: 'emails',
query: { multi_match: { query, fields: ['subject','body','from'] } }
});
return hits.hits.map(hit => hit._source);
};