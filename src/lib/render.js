import motionAssets from '../data/motion-assets.json';
import mobileMedia from '../data/mobile-media.json';
import webMedia from '../data/web-media.json';
// Build-time presentation helpers. These are never shipped to the browser.
import data from '../data/portfolio.json';
import { PROJECTS } from './projects.js';
const {A,FILMS,DIM,FEATURED,CASE_DECISION_MEDIA,TAG_COLORS,PROJECT_TAGS,MEDIA_DESCRIPTIONS,CATEGORIES,HOME_MEDIA_EXCLUSIONS,SOURCES}=data;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Phones (<=768px) get the smaller copies from scripts/mobile-media.py. Desktop keeps the original file:
// its sizes slot is the native width, so the original is always the candidate a desktop picks.
const MOBILE_SIZES='(max-width: 480px) 80vw, (max-width: 768px) 84vw';
// In a rail the artwork is RAIL_HEIGHT tall on desktop, so the slot is that height times the image ratio and the
// browser picks the smallest copy that still covers it (the original on dense screens when nothing smaller does).
const RAIL_HEIGHT=420;
const responsive=(key,mobileSizes=MOBILE_SIZES,inRail=false)=>{const set=mobileMedia.images[key];if(!set)return '';const native=DIM[key][0];const slot=inRail?Math.min(native,Math.ceil(RAIL_HEIGHT*DIM[key][0]/DIM[key][1])):native;return ` srcset="${set.map(([src,w])=>`${esc(src)} ${w}w`).join(', ')}, ${esc(A[key])} ${native}w" sizes="${mobileSizes}, ${slot}px"`};
const picture=(key,alt='',cls='',eager=false,inRail=false)=>{
 if(inRail && /^wizshop(?:-(?:detail-)?\d+)?$/.test(key))return `<video width="1200" height="900" class="${cls}" aria-label="${esc(alt)}" src="${esc(A[key].replace(/\.webp$/,'.webm'))}" poster="${esc(A[key])}" muted loop playsinline preload="none"></video>`;
 if(A[key]?.endsWith('.mp4'))return `<video width="${DIM[key][0]}" height="${DIM[key][1]}" src="${esc(webMedia.videos[key]||A[key])}" data-asset="${key}" aria-label="${esc(alt)}" class="${cls}" ${(key.startsWith('bhabha-motion-')||key.startsWith('original-')||A[key].startsWith('assets/optimized/'))?`data-poster="${webMedia.posters[key]||A[key].replace(/\.mp4$/,'.jpg')}"`:""}  muted loop playsinline preload="none" draggable="false"></video>`;
 const img=`<img ${eager?'fetchpriority="high"':'loading="lazy"'} width="${DIM[key][0]}" height="${DIM[key][1]}" src="${esc(A[key])}"${responsive(key,inRail?MOBILE_SIZES:'(max-width: 768px) 100vw',inRail)} data-asset="${key}" alt="${esc(alt)}" class="${cls}" decoding="async" draggable="false">`;
 // Heavy animated webps: the page shows a still frame here, then interactions.js swaps in a small looping mp4.
 const anim=inRail&&mobileMedia.anim[key];
 return anim?`<picture class="mobile-anim" style="display:contents"><source srcset="${esc(anim.frame)}">${img}</picture>`:img;
};
const link=(p,cls='')=>`<a class="${cls}" href="project/${p.id}/">${picture(p.id,p.title+' — '+p.type)}<div class="index-caption"><h2>${p.title}</h2><span>${p.category} ↗</span></div>${projectTags(p)}</a>`;
const tag=t=>`<span class="tag">${t}</span>`;
const artStyle=key=>`--image-ratio:${DIM[key][0]/DIM[key][1]};--native-width:${DIM[key][0]}px`;
function projectSummary(p){return p.summary||p.body||p.desc;}

function projectTagIcon(tag){
 const icons={
  technology:'<path d="M3 7l4-2v14l-4-2zm6-3 5-2v20l-5-2zm7 1 5-2v18l-5-2z"/>',
  brand:'<path d="M12 5c-5-7-12 0-7 5-7 5 0 12 5 7 5 7 12 0 7-5 7-5 0-12-5-7Z"/><circle cx="12" cy="12" r="2.4" fill="var(--tag-surface)"/>',
  film:'<path d="M3 4h18v16H3zm2 2v3h2V6zm0 5v3h2v-3zm0 5v2h2v-2zm12-10v3h2V6zm0 5v3h2v-3zm0 5v2h2v-2z" fill-rule="evenodd"/><path d="m10 8 6 4-6 4z" fill="var(--tag-surface)"/>',
  web:'<path d="M3 4h18v16H3zm2 5v9h14V9z" fill-rule="evenodd"/><circle cx="6" cy="6.5" r=".75" fill="var(--tag-surface)"/><circle cx="9" cy="6.5" r=".75" fill="var(--tag-surface)"/>',
  finance:'<path d="M3 15h4v6H3zm7-6h4v12h-4zm7-6h4v18h-4z"/>',
  education:'<path d="m12 3 11 5-11 5L1 8zm-7 9 7 3 7-3v6l-7 3-7-3z"/>',
  health:'<path d="M8 2h8v6h6v8h-6v6H8v-6H2V8h6z"/>',
  editorial:'<path d="M3 3h18v18H3zm3 3v6h5V6zm8 0v2h4V6zm0 4v2h4v-2zm-8 5v2h12v-2z" fill-rule="evenodd"/>',
  campaign:'<path d="M3 9h6l12-6v18L9 15H3zm2 8h4l2 5H6z"/>',
  tools:'<path d="m15 2 7 7-4 4-7-7zM9 8l7 7-7 7H2v-7z"/>',
  business:'<path d="M8 2h8v4h6v15H2V6h6zm2 2v2h4V4zM4 11v2h7v2h2v-2h7v-2z" fill-rule="evenodd"/>',
  mobility:'<path d="m6 3-4 8v9h3v-3h14v3h3v-9l-4-8zm1 2h10l2 5H5zm-2 7v3h3v-3zm11 0v3h3v-3z" fill-rule="evenodd"/>'
 };
 const type=({'Fintech':'finance','AI':'technology','Tools':'tools','B2B':'business','Education':'education','Health':'health','Brand':'brand','Identity':'brand','Web':'web','Digital':'web','Editorial':'editorial','Film':'film','Automotive':'mobility','Campaign':'campaign','Mobility':'mobility','SaaS':'technology','Content':'editorial','UI/UX':'web','Experiments':'tools'})[tag]||'brand';
 return `<svg class="project-tag__icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">${icons[type]}</svg>`;
}

function projectTags(p){const tags=PROJECT_TAGS[p.id]||(p.tags||[p.category].filter(Boolean));if(!tags||!tags.length)return '';return `<div class="project-tags">${tags.map(t=>`<span class="project-tag">${projectTagIcon(t)}<span>${esc(t)}</span></span>`).join('')}</div>`;}

function artwork(p,key,i,coverLink=false){return coverLink?`<a class="art-slide" style="${artStyle(key)}" href="project/${p.id}/" aria-label="View ${esc(p.title)} project — ${esc(p.captions[i])}">${picture(key,p.captions[i],'',false,true)}</a>`:`<button class="art-slide" style="${artStyle(key)}" data-lightbox="${key}" data-caption="${esc(p.captions[i])}" aria-label="Enlarge ${esc(p.captions[i])}">${picture(key,p.captions[i],'',false,true)}</button>`}

function railControls(p){return `<div class="rail-footer"><span class="rail-hint-desktop">Scroll to see more</span><span class="rail-hint-mobile">Drag to see more →</span><div><button class="motion-toggle" aria-label="Pause gallery motion" aria-pressed="false">Play motion</button><button class="rail-prev" aria-label="Previous ${p.title} artwork">←</button><button class="rail-next" aria-label="Next ${p.title} artwork">→</button></div></div>`}

function gallery(p, caseStudyLabel = '') {
 const caseStudyLink = caseStudyLabel
  ? `<a class="text-link" href="project/${esc(p.id)}/">${esc(caseStudyLabel)}</a>`
  : '';
 return `<section class="project-row" aria-labelledby="row-${p.id}"><div class="row-heading"><h2 class="project-row-heading"><a href="project/${p.id}/" class="row-title" id="row-${p.id}">${p.title}</a></h2><p>${esc(projectSummary(p))}</p>${caseStudyLink}${projectTags(p)}</div><div class="rail natural-rail" data-moving tabindex="0" role="region" aria-label="${p.title} artwork gallery">${p.assets.map((key,i)=>artwork(p,key,i,true)).join('')}${p.assets.length===1?`<a class="rail-note" href="project/${p.id}/" style="--project-color:${p.color}"><span>${p.role}</span><p>${p.lead}</p><span>View project ↗</span></a>`:''}</div></section>`}

function films(){return `<section class="film-section"><div class="section-title"><div><h2>Documentaries and <em>Indiclasses.</em></h2><p class="sr-film-sub">Art direction and motion for Prachyam’s documentaries and Indiclass series, with 5M+ views across the content I created.</p></div></div><div class="film-grid">${FILMS.map((f,i)=>`<a class="film-card" href="${f.url}" target="_blank" rel="noopener noreferrer">${picture(f.asset,`Thumbnail for ${f.title}, a Prachyam ${f.type==='Indiclass'?'Indiclass lesson':'documentary'}`)}<div class="film-meta"><span>${f.type}</span><span>↗</span></div><h3>${esc(f.title)}</h3></a>`).join('')}</div></section>`}

function footer(){return `<footer class="portfolio-footer" aria-label="Portfolio footer"><div class="pf-main"><div class="pf-identity"><a class="pf-name" href="./">Shubham<br>Shinde<span aria-hidden="true">↗</span></a><p class="pf-statement">I’m a design lead who also does the making.</p></div><div class="pf-navigation"><nav aria-label="Footer navigation"><a href="work/">Selected work <span aria-hidden="true">↗</span></a><a href="about/">About me <span aria-hidden="true">↗</span></a><a href="studies/">Case studies <span aria-hidden="true">↗</span></a><a href="services/">Services <span aria-hidden="true">↗</span></a><a href="blog/">Notes <span aria-hidden="true">↗</span></a><a href="experiments/">Experiments <span aria-hidden="true">↗</span></a><a href="contact/">Contact <span aria-hidden="true">↗</span></a><a href="Shubham-Shinde-Resume.html" target="_blank" rel="noopener">Résumé <span aria-hidden="true">↗</span></a><a href="https://www.behance.net/shubhamshinde" target="_blank" rel="noopener noreferrer">Behance <span aria-hidden="true">↗</span></a><button type="button" id="search-toggle" class="pf-guide">Ask about my work <span aria-hidden="true">↗</span></button></nav><a class="pf-cta" href="contact/"><span>Say hello</span><span class="pf-arrow" aria-hidden="true">↗</span></a></div><div class="pf-contact"><span class="pf-label">Want to work together?</span><p>I work on brand identity, websites, art direction and motion. Tell me what you’re working on.</p><a href="mailto:shubhamshinde52@gmail.com">shubhamshinde52@gmail.com <span aria-hidden="true">↗</span></a></div></div><div class="pf-bottom"><span>© ${new Date().getFullYear()} Shubham Shinde</span><a href="./">Back to home <span aria-hidden="true">↑</span></a></div></footer>`;}

function homeGallery(p){
 if(p.id==='wizshop'){
   const slides=[
     [p.assets[0],p.captions[0]],
     ['wizshop-detail-02','Syncing price lists from NetSuite'],
     ['wizshop-campaign','Win-back campaign for inactive retailers'],
     ['wizshop-detail-04','Switching the store from draft to live'],
     ['wizshop-checks','Daily storefront checks'],
     ['wizshop-detail-05','Preparing a spring restock email with WizAgents'],
     ...p.assets.slice(1).map((key,i)=>[key,p.captions[i+1]])
   ];
   return gallery({...p,assets:slides.map(([key])=>key),captions:slides.map(([,caption])=>caption)});
 }
 const excluded=HOME_MEDIA_EXCLUSIONS[p.id]||[];if(excluded.length){const indices=p.assets.map((key,i)=>i).filter(i=>!excluded.includes(p.assets[i]));p={...p,assets:indices.map(i=>p.assets[i]),captions:indices.map(i=>p.captions[i])};}if(p.id==='benchmark-report'){return gallery({...p,assets:["original-benchmark-insight", "original-benchmark-criteria", "benchmark-poster-orders", "benchmark-poster-images", "benchmark-poster-seats", "benchmark-data", "benchmark-contents"],captions:["Data to insight \u2014 animated report introduction", "Benchmark criteria \u2014 motion sequence", "Digital order capture \u2014 animated poster", "Product images \u2014 animated poster", "Rep seats \u2014 animated poster", "Benchmark charts and company overview", "Contents and introduction \u2014 editorial layout"]})}return gallery(p.id==='wizcrm'?{...p,assets:["original-crm-features", "original-crm-home-copilot", "crm-home-pipeline", "crm-home-dashboard", "crm-home-desktop", "crm-home-features"],captions:["WizCRM — feature animation", "AI copilot and deal pipeline — motion study", "Deals pipeline — product visual", "Accounts, activities and reporting — product visual", "WizCRM — desktop landing page", "WizCRM — core capability illustrations"]}:p)}

function about(){return `<article class="about-folio about-personal about-editorial about-short" aria-label="About Shubham Shinde">
<section class="ae ae-intro"><h1>Studio Shubham is an independent design studio by Shubham Shinde, for founder-led brands.</h1><div class="ae-intro-grid"><div class="ae-intro-copy"><p>I’m Shubham Shinde, a design lead and art director with 7+ years across SaaS, film and brand work. I lead design at WizCommerce, a B2B commerce software company, and take a small number of freelance projects with teams in the US, Australia and India. <a href="/design-studio-for-us-startups/">How I work with US founders</a></p><p class="personal-intro">I started freelance design work in 2019 and moved from civil engineering into design full-time in 2020. Fewer bridges. More browser tabs. Outside client work, I build small tools with code and AI, like <a class="company-link" href="experiments/">PinDrop and Dither Boil</a>.</p></div><figure class="ae-portrait"><img src="assets/about-shubham-red.webp" alt="Shubham Shinde seated in a studio" width="1122" height="1402" fetchpriority="high"><figcaption>Shubham Shinde <span>Still a work in progress.</span></figcaption></figure></div></section>
<section class="ae about-stats" aria-label="Experience in numbers"><dl class="about-stat-grid"><div><dt>Years in design</dt><dd>7+</dd></div><div><dt>Brands worked with</dt><dd>50+</dd></div><div><dt>Views on content I’ve created</dt><dd>5M+</dd></div><div><dt>Combined funding raised by companies I’ve worked with</dt><dd>$25M+</dd></div></dl></section>
<section class="ae ae-personality"><h2>Working with me</h2><div class="personality-grid">
<article><h3>You talk to the designer.</h3><p>There is no account manager in between. The person who reads your brief sets the direction and makes the files, from the first call to the handover.</p></article>
<article><h3>A short brief to start.</h3><p>Send the context, the audience, what you need and any dates in view. We agree the deliverables, timeline and fee in writing before work begins. A free <a class="company-link" href="contact/">brand or website audit</a> is a good first step.</p></article>
<article><h3>Rough versions, early.</h3><p>I like clear context, room to make decisions and people who challenge an idea. Show me a rough version of what you have, and we work it out from there.</p></article>
</div></section>
<section class="ae personal-career"><h2>My career,<br>so far</h2><div class="career-list"><p>A few stops along the way, from automotive campaigns and documentary films to B2B software.</p><dl><div><dt><a class="career-company" href="https://100kmph.com/" aria-label="100kmph website"><img src="assets/brand-logos/small/100kmph.webp" alt="100kmph" loading="lazy" width="160" height="48"></a></dt><dd>Graphic design · Automotive campaigns</dd></div><div><dt><a class="career-company" href="https://prachyam.com/" aria-label="Prachyam website"><img src="assets/brand-logos/small/prachyam.webp" alt="Prachyam" loading="lazy" width="160" height="48"></a></dt><dd>Creative leadership &amp; art direction · Films and culture</dd></div><div><dt><a class="career-company" href="https://www.getphyllo.com/" aria-label="Phyllo website"><img src="assets/brand-logos/small/phyllo.webp" alt="Phyllo" loading="lazy" width="160" height="48"></a></dt><dd>Social, campaigns &amp; product communication</dd></div><div><dt><a class="career-company" href="https://www.ecolab.com/" aria-label="Ecolab website"><img src="assets/brand-logos/small/ecolab.webp" alt="Ecolab" loading="lazy" width="160" height="48"></a></dt><dd>Visual design &amp; design direction</dd></div><div><dt><a class="career-company" href="https://wizcommerce.com/" aria-label="WizCommerce website"><img src="assets/brand-logos/wizcommerce.svg" alt="WizCommerce" loading="lazy" width="160" height="48"></a><span>Now</span></dt><dd>Graphic Design Lead · B2B commerce</dd></div></dl><a class="career-resume" href="Shubham-Shinde-Resume.html" target="_blank" rel="noopener">View my résumé</a></div></section>
<section class="ae about-services"><h2>What I can<br>help with</h2><dl class="about-service-list"><div><dt>Brand identity</dt><dd>A logo, colour, type and the rules that hold them together, as in the <a class="company-link" href="project/vistara/">Studio Vistara identity</a>.</dd></div><div><dt>Art direction</dt><dd>One visual direction across a report, campaign or film. <a class="company-link" href="project/benchmark-report/">WizCommerce’s B2B Commerce Benchmark Report</a> had 150 downloads after its September launch.</dd></div><div><dt>Motion &amp; film</dt><dd>Titles, maps and explainer sequences, like the 1960s-inspired graphics for <a class="company-link" href="project/bhabha/">the Homi Bhabha documentary</a>.</dd></div><div><dt>Website design</dt><dd>Pages that explain the offer and lead to one next step. <a class="company-link" href="project/daulat/">The Daulat website</a> brought 15% more site visits and form submissions in the three months after launch.</dd></div></dl></section>

</article>`}

function studies(){return `<section class="page-intro"><h1>Case studies: the brief, my role and the decisions</h1><p>Each case study sets out what was asked, what I made and, where there is one, the result: from <a class="company-link" href="project/daulat/">the Daulat website</a> to <a class="company-link" href="project/benchmark-report/">WizCommerce’s benchmark report</a>. The filters sort them by kind of work.</p></section>${projectIndex()}`}

function projectLinks(p){
  const links=p.externalLinks?.length?p.externalLinks:(SOURCES[p.id]?[{label:'Full project on Behance',url:SOURCES[p.id]}]:[]);
  return links.map(link=>`<a class="text-link" href="${esc(link.url)}" target="_blank" rel="noopener noreferrer">${esc(link.label)}</a>`).join('');
}

function caseGallery(p){return `<section class="project-row case-gallery" aria-label="${p.title} moving gallery"><div class="rail natural-rail" data-moving tabindex="0" role="region" aria-label="${p.title} artwork gallery">${p.assets.map((key,i)=>artwork(p,key,i)).join('')}${p.assets.length===1?`<div class="case-end" style="--project-color:${p.color}"><h2>${p.lead}</h2><p>${p.id==='wizcrm'?'Full film coming soon.':p.body}</p>${SOURCES[p.id]?`<a class="text-link" href="${SOURCES[p.id]}" target="_blank" rel="noopener noreferrer">View project on Behance</a>`:''}</div>`:''}</div>${railControls(p)}${SOURCES[p.id]?`<a class="case-source text-link" href="${SOURCES[p.id]}" target="_blank" rel="noopener noreferrer">Full project on Behance</a>`:''}</section>`}

function caseIcon(name){const paths={down:'M12 4v16M5 13l7 7 7-7',mail:'M3 5h18v14H3zM3 5l9 8 9-8',category:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',role:'M15 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM5 21v-3a7 7 0 0 1 14 0v3',owner:'m5 12 4 4L19 6M4 21h16',year:'M4 5h16v16H4zM8 2v6M16 2v6M4 11h16',brief:'M5 3h14v18H5zM8 8h8M8 12h8M8 16h5',craft:'m4 16 12-12 4 4L8 20H4v-4ZM13 7l4 4',work:'M3 4h18v16H3zM3 16l6-6 5 5 3-3 4 4M16 8h1',result:'M4 20V10M10 20V4M16 20v-8M22 20H2',detail:'M4 6h16M4 12h16M4 18h10'};return `<svg class="case-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]||paths.detail}"/></svg>`}

function caseMedia(p,key,eager=false){
  const index=p.assets.indexOf(key);
  const caption=p.captions[index]||p.title+' — selected work';
  const video=A[key]?.endsWith('.mp4');
  const poster=video&&(key.startsWith('original-')||key.startsWith('bhabha-motion-')||A[key].startsWith('assets/optimized/'))?A[key].replace(/\.mp4$/,'.jpg'):'';
  return `<figure class="case-media" data-case-media="${esc(key)}">${video
    ?`<video src="${esc(A[key])}" width="${DIM[key][0]}" height="${DIM[key][1]}" ${poster?`poster="${esc(poster)}"`:''} controls playsinline preload="none" aria-label="${esc(caption)}"></video>`
    :`<button class="case-media-open" data-lightbox="${esc(key)}" data-caption="${esc(caption)}" aria-label="Enlarge ${esc(caption)}">${picture(key,caption,'',eager)}<span aria-hidden="true">View larger ↗</span></button>`}
    <figcaption><span>${esc(caption)}</span><span>${video?'Play film':'View artwork'}</span></figcaption></figure>`;
}

function caseDecisionItems(p){
  return (p.story?.decisions||[]).map((text,i)=>({text,key:CASE_DECISION_MEDIA[p.id]?.[i]}));
}

// The written case study under the gallery. Content comes from the optional `page` object in
// src/content/projects/<id>.json: {brief, did:[paragraphs], outcome, qa:[{q,a}], related:[{href,label,note}], reading:[{href,label,source}]}.
// Text may hold links as [words](/path/) for pages on this site or [words](https://…) for outside pages.
const inline=t=>esc(t).replace(/\[([^\]]+)\]\(((?:\/|https:\/\/)[^)\s]+)\)/g,(_,w,u)=>u.startsWith('/')?`<a href="${u.slice(1)}">${w}</a>`:`<a href="${u}" target="_blank" rel="noopener">${w}</a>`);
function projectNotes(p){
  const n=p.page;if(!n)return '';
  const paras=v=>[].concat(v||[]).map(t=>`<p>${inline(t)}</p>`).join('');
  const list=(items,meta)=>`<ul class="sr-case-links">${items.map(x=>{const ext=/^https:/.test(x.href);return `<li><a href="${esc(ext?x.href:x.href.replace(/^\//,''))}"${ext?' target="_blank" rel="noopener"':''}>${esc(x.label)}</a>${meta(x)?`<span>${esc(meta(x))}</span>`:''}</li>`}).join('')}</ul>`;
  const block=(title,body)=>body?`<div class="sr-case-block"><h2>${title}</h2><div class="sr-case-text">${body}</div></div>`:'';
  const qa=(n.qa||[]).length?`<div class="sr-case-block sr-case-qa"><h2>Questions people ask</h2><div class="sr-case-text">${n.qa.map(x=>`<h3>${esc(x.q)}</h3><p>${inline(x.a)}</p>`).join('')}</div></div>`:'';
  return `<section class="sr-case" aria-label="${esc(p.title)} case study">${block('The brief',paras(n.brief))}${block('What I did',paras(n.did))}${block('The outcome',paras(n.outcome))}${qa}${(n.related||[]).length?block('Related work',list(n.related,x=>x.note)):''}${(n.reading||[]).length?block('Further reading',list(n.reading,x=>x.source)):''}</section>`;
}

function projectPage(p){
  const next=PROJECTS[(PROJECTS.indexOf(p)+1)%PROJECTS.length];
  const motion=new Set(motionAssets);
  const ordered=[...p.assets.filter(k=>motion.has(k)),...p.assets.filter(k=>!motion.has(k))];
  const links=[...(p.watchLinks||[]),...(p.externalLinks?.length?p.externalLinks:(SOURCES[p.id]?[{label:'View on Behance',url:SOURCES[p.id]}]:[]))];
  const media=ordered.map((key,i)=>{
    const caption=p.captions[p.assets.indexOf(key)]||p.title;
    const ratio=DIM[key][0]/DIM[key][1];
    const full=!['crm-tablet','crm-laptop'].includes(key)&&(motion.has(key)||ratio>1.7||ratio<.65||/overview|typograph|guideline|brief|website|layout|editorial|report|direction|opportunit|capabilit|dashboard|pipeline|landing|presentation/i.test(caption));
    return `<div class="case-index-cell ${full?'is-wide':''}">${caseMedia(p,key,i===0)}</div>`;
  }).join('');
  return `<div class="case-index-layout"><aside class="case-index-info"><a class="case-index-back" href="work/">All work</a><h1>${esc(p.title)}</h1><p>${esc(projectSummary(p))}</p><dl><dt>My role</dt><dd>${esc(p.role)}</dd>${p.year?`<dt>Year</dt><dd>${esc(p.year)}</dd>`:''}</dl>${p.context?`<p class="case-index-context">${esc(p.context)}</p>`:''}<nav class="case-index-links" aria-label="Project links">${links.map(l=>`<a class="case-index-primary" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)}</a>`).join('')}</nav></aside><section class="case-index-grid" aria-label="${esc(p.title)} selected work">${media}</section></div>${projectNotes(p)}<nav class="case-index-end" aria-label="Continue exploring"><a href="project/${next.id}/">Next: ${esc(next.title)}</a></nav>`;
}

function storySections(p){
  return `<section class="case-decisions" id="case-process" tabindex="-1"><div class="case-section-heading"><div><h2>What shaped the design</h2></div></div>${caseDecisionItems(p).map((d,i)=>`<article class="case-decision"><div class="case-decision-copy"><span class="case-decision-number">${String(i+1).padStart(2,'0')}</span><p>${esc(d.text)}</p></div>${d.key?caseMedia(p,d.key):''}</article>`).join('')}</section>`;
}

function projectIndex(){return `<section class="studies-index"><div class="filter-bar" role="group" aria-label="Filter projects">${['All',...CATEGORIES].map((x,i)=>`<button class="pill ${i===0?'active':''}" data-filter="${x}" aria-pressed="${i===0}">${x}</button>`).join('')}</div><div class="index-grid studies-grid">${PROJECTS.map(p=>`<div data-category="${p.category}">${link(p,'index-card')}</div>`).join('')}</div></section>`}
export {projectSummary,projectNotes,projectPage,gallery,homeGallery,films,footer,about,studies};
