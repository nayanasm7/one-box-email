import React, { useState } from 'react';
import axios from 'axios';
interface Email { subject:string; from:string; body:string; account:string; }
const EmailList: React.FC = () => {
const [emails, setEmails] = useState<Email[]>([]);
const [query, setQuery] = useState('');
const searchEmails = async () => { const res = await axios.get(`http://localhost:4000/emails/search?q=${query}`); setEmails(res.data); };
return (<div>
<input type="text" placeholder="Search emails" value={query} onChange={e=>setQuery(e.target.value)} />
<button onClick={searchEmails}>Search</button>
<ul>{emails.map((email,i)=>(<li key={i}><b>{email.subject}</b> from {email.from} ({email.account})<p>{email.body}</p></li>))}</ul>
</div>);
};
export default EmailList;