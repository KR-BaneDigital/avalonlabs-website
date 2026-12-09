import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHmac,randomUUID} from 'node:crypto';
import {authenticateNotice,parseNotice} from '../lib/operational-notifications';
test('rejects unsigned, modified, stale and malformed notification requests',()=>{
 const key='x'.repeat(48),now=Date.now(),timestamp=String(now),body=JSON.stringify({id:randomUUID()});
 const signature=createHmac('sha256',key).update(`${timestamp}.${body}`).digest('hex');
 assert.equal(authenticateNotice(body,timestamp,signature,key,now),true);
 assert.equal(authenticateNotice(body+'x',timestamp,signature,key,now),false);
 assert.equal(authenticateNotice(body,timestamp,signature,key,now+300001),false);
 assert.equal(authenticateNotice(body,timestamp,null,key,now),false);
 assert.equal(authenticateNotice(body,timestamp,'x'.repeat(64),key,now),false);
});
test('only accepts fixed operational templates, never recipient, URL or form content',()=>{
 const p={id:randomUUID(),kind:'demo_request',code:'new_demo',reference:randomUUID()};
 assert.deepEqual(parseNotice(p),p);
 const waitlist={...p,code:'new_waitlist'};
 assert.deepEqual(parseNotice(waitlist),waitlist);
 assert.equal(parseNotice({...waitlist,kind:'security_alert'}),null);
 for(const extra of [{to:'someone@example.com'},{text:'private text'},{url:'https://attacker.example'}])assert.equal(parseNotice({...p,...extra}),null);
 assert.equal(parseNotice({...p,code:'arbitrary'}),null);
 assert.equal(parseNotice({...p,kind:'security_alert'}),null);
 assert.equal(parseNotice({...p,reference:'<script>'}),null);
});
