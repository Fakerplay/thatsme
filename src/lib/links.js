const companies={Daulat:'https://daulat.co.in/',insightIQ:'https://www.insightiq.ai/use-cases/influencer-marketing',WizCommerce:'https://wizcommerce.com/',Prachyam:'https://prachyam.com/',Phyllo:'https://www.getphyllo.com/',Ecolab:'https://www.ecolab.com/','100kmph':'https://100kmph.com/'};
// Links the first plain-text mention of each company, outside links, buttons and headings; later mentions stay text.
function companyLinks(html){let blocked=0;const seen=new Set();return html.split(/(<[^>]+>)/g).map(part=>{if(part[0]==='<'){if(/^<(a|button|h[1-6]|summary)\b/.test(part))blocked++;if(/^<\/(a|button|h[1-6]|summary)>/.test(part))blocked--;return part;}return blocked?part:part.replace(/\b(WizCommerce|Prachyam|Phyllo|Ecolab|100kmph|Daulat|insightIQ)\b/g,name=>{if(seen.has(name))return name;seen.add(name);return '<a class="company-link" href="'+companies[name]+'">'+name+'</a>'})}).join('')}

export {companies,companyLinks};
