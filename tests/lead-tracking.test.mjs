import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

function setup() {
  const events = [], handlers = {};
  const document = {
    baseURI: 'https://studioshubham.com/',
    addEventListener(name, fn) { handlers[name] = fn; },
  };
  const context = { document, URL, URLSearchParams, Event, location: new URL('https://studioshubham.com/contact/'), window: {gtag: (...args) => events.push(args)} };
  vm.runInNewContext(fs.readFileSync('assets/track.js','utf8'), context);
  return {events, handlers, context};
}

test('intent actions stay separate from leads and omit email and query values', () => {
  const {events, handlers} = setup();
  for (const href of ['mailto:test@example.org','contact/?r=private','Shubham-Shinde-Resume.html','project/wizcrm/',null]) {
    handlers.click({target:{closest:()=>({id:href?'':'resume-print', hasAttribute:()=>!!href, getAttribute:()=>href, textContent:'private'})}});
  }
  assert.deepEqual(events.map(e=>e[1]),['email_click','contact_click','resume_click','case_study_click','resume_print']);
  assert.equal(events[3][2].project_slug,'wizcrm');
  assert.doesNotMatch(JSON.stringify(events), /private|example.org/);
});

test('count only confirmed submissions, never a URL parameter, rejected request or honeypot', async () => {
  const {events, handlers, context} = setup();
  const button = {querySelector:()=>({})}, status={dataset:{}};
  const form={action:'https://formsubmit.co/test',querySelector:q=>q.startsWith('button')?button:status,reset(){},addEventListener:(name,fn)=>handlers[name]=fn};
  context.location.search='?sent=1';
  context.document.getElementById=()=>form;
  context.document.dispatchEvent=e=>handlers[e.type]();
  context.window.fetch=context.window.FormData=true;
  let honey='', result;
  context.FormData=class {getAll(){return []} delete(){} get(){return honey}};
  context.fetch=async()=>({ok:true,json:async()=>result});
  context.setTimeout=fn=>fn();
  const source=fs.readFileSync('src/pages/contact.astro','utf8').split('<script is:inline>').pop().split('</script>')[0];
  vm.runInNewContext(source,context);
  for (const [body,trap] of [[{},''],[{success:'false'},''],[{success:true},'spam'],[{success:'true'},'']]) {
    result=body; honey=trap;
    await handlers.submit({preventDefault(){}});
  }
  assert.deepEqual(events.map(e=>e[1]),['generate_lead']);
});
