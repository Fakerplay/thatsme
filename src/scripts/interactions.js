const {A,M={},PROJECTS}=JSON.parse(document.getElementById('portfolio-client-data').textContent);
// Phones (<=768px) skip masking for artwork during scroll reveals.
const PHONE=matchMedia('(max-width: 768px)').matches;
const app=document.querySelector('#app'),dialog=document.querySelector('#lightbox'),searchDialog=document.querySelector('#search-dialog');let routeCleanup=()=>{};
function refineIcons(){document.querySelectorAll('a,button,.art-caption').forEach(el=>{const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);const nodes=[];while(walker.nextNode())if(/[↗↘→←↑]/.test(walker.currentNode.textContent))nodes.push(walker.currentNode);nodes.forEach(node=>{const frag=document.createDocumentFragment();node.textContent.split(/([↗↘→←↑])/).forEach(part=>{if(!/[↗↘→←↑]/.test(part)){frag.append(document.createTextNode(part));return}const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('class','cta-icon');svg.setAttribute('aria-hidden','true');svg.innerHTML='<path d="M6 18 18 6M6 6h12v12"/>';if(part==='←'){svg.innerHTML='<path d="M18 12H6m6-6-6 6 6 6"/>';}if(part==='→'){svg.innerHTML='<path d="M6 12h12m-6-6 6 6-6 6"/>';}if(part==='↑'){svg.innerHTML='<path d="M12 18V6m-6 6 6-6 6 6"/>';}frag.append(svg)});node.replaceWith(frag)})})}

function aboutStackPanels(){
 const folio=document.querySelector('.about-personal');if(!folio||folio.classList.contains('about-editorial'))return ()=>{};
 const panels=[...folio.querySelectorAll(':scope > .ae')];
 const measure=()=>panels.forEach(panel=>panel.style.setProperty('--panel-top',Math.min(16,innerHeight-panel.offsetHeight-16)+'px'));
 const observer=new ResizeObserver(measure);panels.forEach(panel=>observer.observe(panel));window.addEventListener('resize',measure);measure();
 return ()=>{observer.disconnect();window.removeEventListener('resize',measure)};
}

// Scroll reveals: text rises out of a slight blur, visuals uncover through a soft mask,
// units entering together stagger in reading order, all on a long ease-out.
// JS adds the hiding classes itself, so with JS off or failed everything stays readable.
function entranceMotion(){
 const preference=matchMedia('(prefers-reduced-motion: reduce)');
 if(preference.matches||!('IntersectionObserver' in window)||!Element.prototype.animate)return ()=>{};
 const EASE='cubic-bezier(.16,1,.3,1)',STEP=90,MAX_WAIT=360;
 const VISUAL='.rail,figure,.film-card,.index-card img,.case-media,.story-object';
 const UNIT=VISUAL+',h1,h2,h3,p,dl,ul,ol,.project-tags,.pf-navigation,.pf-bottom,.pf-name,.pf-label,.btn,.text-link,.back-link,.case-all-work,.case-detail-links,.case-icon,.case-decision-number,.intro-links,.story-bottom,.motion-toggle,.rail-prev,.rail-next';
 const hero=document.querySelector('#app .hero-storymaker');
 const candidates=[...document.querySelectorAll('#app :is('+UNIT+')')].filter(el=>!el.closest('[hidden]')&&!(hero&&hero.contains(el)));
 // Only the outermost unit animates, so nothing moves twice.
 const outermost=candidates.filter(el=>{for(let p=el.parentElement;p&&p!==app;p=p.parentElement)if(p.matches(UNIT))return false;return true});
 // Phones: artwork is never held at opacity 0 waiting for a reveal; it is simply there when you scroll to it.
 const units=PHONE?outermost.filter(el=>!el.matches(VISUAL)):outermost;
 const animations=new Map();
 let queueEnd=0;
 const show=el=>el.classList.remove('reveal-wait');
 const reveal=el=>{
  if(preference.matches||el.contains(document.activeElement)){show(el);return}
  const now=performance.now();
  const start=Math.max(now,Math.min(queueEnd,now+MAX_WAIT));
  queueEnd=start+STEP;
  const visual=el.matches(VISUAL);
  // Opacity/translate/blur have no end value, so each element settles on its own styles (rotations, faded text) without a snap.
  const frames=visual
   ?[{opacity:0,translate:'0 18px',clipPath:'inset(14% 4% 14% 4% round 14px)'},{clipPath:'inset(0% 0% 0% 0% round 0px)'}]
   :[{opacity:0,translate:'0 18px',filter:'blur(14px)'},{}];
  const animation=el.animate(frames,{duration:visual?1200:900,delay:start-now,easing:EASE,fill:'backwards'});
  show(el);
  animations.set(el,animation);
  animation.finished.catch(()=>{}).finally(()=>animations.delete(el));
 };
 const observer=new IntersectionObserver(entries=>{
  // Reading order: top to bottom, then left to right.
  entries.sort((a,b)=>(a.boundingClientRect.top-b.boundingClientRect.top)||(a.boundingClientRect.left-b.boundingClientRect.left)).forEach(entry=>{
   const el=entry.target;
   // Already scrolled past (reload mid-page, anchor jump): leave it visible, never animate it.
   if(entry.boundingClientRect.bottom<=0){observer.unobserve(el);show(el);return}
   if(!entry.isIntersecting)return;
   observer.unobserve(el);
   reveal(el);
  });
 },{threshold:0,rootMargin:PHONE?'0px':'0px 0px -6% 0px'});
 // Never hold the first viewport behind a script, an animation or a timer.
 const belowFold=units.filter(el=>el.getBoundingClientRect().top>=window.innerHeight);
 belowFold.forEach(el=>{el.classList.add('reveal-wait');observer.observe(el)});
 const onFocus=event=>{const el=event.target.closest?.('.reveal-wait');if(el){observer.unobserve(el);show(el)}animations.forEach((a,el)=>{if(el.contains(event.target))a.finish()})};
 const stop=()=>{observer.disconnect();animations.forEach(a=>a.cancel());animations.clear();belowFold.forEach(show)};
 const reduce=()=>{if(preference.matches)stop()};
 document.addEventListener('focusin',onFocus);preference.addEventListener('change',reduce);
 return ()=>{stop();document.removeEventListener('focusin',onFocus);preference.removeEventListener('change',reduce)};
}

// Rails use lazy images for their first frame. Only a visible, playing preview
// needs a decoder. The project page keeps its full-quality, user-controlled file.
function startPreview(image) {
  const key = image.dataset.clip;
  const video = document.createElement('video');
  for (const name of ['width', 'height', 'class', 'draggable']) {
    video.setAttribute(name, image.getAttribute(name));
  }
  video.setAttribute('aria-label', image.alt);
  video.poster = image.src;
  video.muted = true;
  video.loop = true;
  video.playsInline = true;
  video.preload = 'none';
  video.src = M.a?.[key]?.src || M.v?.[key]?.src || A[key];
  image.replaceWith(video);
  return video;
}

// Small animated WebPs without a separate poster still need a pause state.
function setImagePaused(image, paused) {
  const source = A[image.dataset.asset];
  if (!paused) {
    if (image.getAttribute('src') !== source) image.src = source;
    return;
  }
  if (image.getAttribute('src') !== source || !image.complete || !image.naturalWidth) return;
  const frame = document.createElement('canvas');
  frame.width = image.naturalWidth;
  frame.height = image.naturalHeight;
  frame.getContext('2d').drawImage(image, 0, 0);
  image.src = frame.toDataURL();
}

function prepareRail(rail, preference, signal) {
  // Make the loop when a gallery first comes into view, not at page load.
  const originals = Array.from(rail.children);
  for (const slide of originals) {
    const copy = slide.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    copy.tabIndex = -1;
    rail.append(copy);
  }
  const firstCopy = rail.children[originals.length];
  let cycle = 0;
  let position = rail.scrollLeft;
  let holdUntil = 0;
  let pointer = null;
  let dragged = false;
  let touching = false;
  const measure = () => {
    cycle = firstCopy.offsetLeft - originals[0].offsetLeft;
    position = rail.scrollLeft;
  };
  measure();
  window.addEventListener('resize', measure, {signal});

  const hold = () => { holdUntil = performance.now() + 1800; };
  rail.addEventListener('keydown', event => {
    if (event.target !== rail) return;
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const direction = event.key === 'ArrowRight' ? 1 : -1;
    rail.scrollBy({
      left: direction * Math.max(280, rail.clientWidth * .7),
      behavior: preference.matches ? 'instant' : 'smooth',
    });
  }, {signal});
  rail.addEventListener('wheel', event => {
    if (Math.abs(event.deltaX) > Math.abs(event.deltaY) || event.shiftKey) hold();
  }, {passive: true, signal});
  rail.addEventListener('dragstart', event => event.preventDefault(), {signal});
  rail.addEventListener('pointerdown', event => {
    if (event.button !== 0 || !event.isPrimary) return;
    dragged = false;
    pointer = {id: event.pointerId, x: event.clientX, left: rail.scrollLeft};
  }, {signal});
  rail.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch' || pointer?.id !== event.pointerId) return;
    const distance = event.clientX - pointer.x;
    if (!dragged && Math.abs(distance) <= 6) return;
    if (!dragged) rail.setPointerCapture(event.pointerId);
    dragged = true;
    rail.scrollLeft = pointer.left - distance;
    event.preventDefault();
  }, {signal});
  const release = event => {
    if (pointer?.id !== event.pointerId) return;
    pointer = null;
    hold();
  };
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture', 'pointerleave']) {
    rail.addEventListener(type, release, {signal});
  }
  rail.addEventListener('touchstart', () => { touching = true; }, {passive: true, signal});
  const endTouch = () => { touching = false; hold(); };
  rail.addEventListener('touchend', endTouch, {passive: true, signal});
  rail.addEventListener('touchcancel', endTouch, {passive: true, signal});
  rail.addEventListener('click', event => {
    if (dragged && event.detail) event.preventDefault();
    dragged = false;
  }, {capture: true, signal});

  return (time, elapsed) => {
    if (!cycle || pointer || touching || time < holdUntil || rail.contains(document.activeElement)) return;
    if (Math.abs(position - rail.scrollLeft) > 2) position = rail.scrollLeft;
    position = (position - elapsed * .045 + cycle) % cycle;
    rail.scrollLeft = position;
  };
}

function galleryMotion() {
  if (!('IntersectionObserver' in window)) return () => {};
  const controller = new AbortController();
  const {signal} = controller;
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const toggle = document.querySelector('[data-gallery-toggle]');
  const rails = new Map();
  const visibleRails = new Set();
  const visibleMedia = new Set();
  let paused = preference.matches;
  let frame = 0;
  let last = 0;

  const updateMedia = (item, visible) => {
    const active = visible && !document.hidden;
    if (item.hasAttribute('data-animated-image')) {
      if (active) setImagePaused(item, paused);
      return;
    }
    if (item.hasAttribute('data-clip')) {
      if (!active || paused) return;
      mediaObserver.unobserve(item);
      visibleMedia.delete(item);
      const video = startPreview(item);
      mediaObserver.observe(video);
      return;
    }
    if (!active || (paused && !item.controls)) item.pause();
    else if (!item.controls) item.play().catch(() => {});
  };
  const mediaObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) visibleMedia.add(entry.target);
      else visibleMedia.delete(entry.target);
      updateMedia(entry.target, entry.isIntersecting);
    }
  });
  app.querySelectorAll('.art-slide img').forEach(image => {
    if (image.complete && image.naturalWidth) image.classList.add('is-loaded');
  });
  app.addEventListener('load', event => {
    const image = event.target;
    if (image.matches('.art-slide img')) image.classList.add('is-loaded');
    if (image.hasAttribute('data-animated-image') && paused) setImagePaused(image, true);
  }, {capture: true, signal});

  // One frame callback for the visible galleries, none when paused or offscreen.
  function tick(time) {
    frame = 0;
    if (paused || document.hidden || !visibleRails.size) return;
    const elapsed = Math.max(0, Math.min(time - last, 40));
    last = time;
    if (!dialog.open && !searchDialog.open && !document.body.classList.contains('review-active')) {
      for (const rail of visibleRails) rails.get(rail)(time, elapsed);
    }
    frame = requestAnimationFrame(tick);
  }
  function wake() {
    if (!frame && !paused && !document.hidden && visibleRails.size) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }
  const railObserver = new IntersectionObserver(entries => {
    for (const {target: rail, isIntersecting} of entries) {
      if (!isIntersecting) {
        visibleRails.delete(rail);
        continue;
      }
      if (!rails.has(rail)) {
        rails.set(rail, prepareRail(rail, preference, signal));
        rail.querySelectorAll('[data-clip], [data-animated-image]').forEach(item => mediaObserver.observe(item));
      }
      visibleRails.add(rail);
    }
    wake();
  });
  app.querySelectorAll('.rail[data-moving]').forEach(rail => railObserver.observe(rail));
  app.querySelectorAll('video, .case-media [data-animated-image]').forEach(item => mediaObserver.observe(item));

  function syncMotion() {
    if (toggle) {
      app.toggleAttribute('data-motion-paused', paused);
      toggle.hidden = false;
      toggle.textContent = paused ? 'Play motion' : 'Pause motion';
      toggle.setAttribute('aria-label', paused ? 'Play gallery motion' : 'Pause gallery motion');
    }
    for (const media of visibleMedia) updateMedia(media, true);
    wake();
  }
  toggle?.addEventListener('click', () => { paused = !paused; syncMotion(); }, {signal});
  preference.addEventListener('change', () => { paused = preference.matches; syncMotion(); }, {signal});
  document.addEventListener('visibilitychange', syncMotion, {signal});
  syncMotion();

  return () => {
    controller.abort();
    railObserver.disconnect();
    mediaObserver.disconnect();
    cancelAnimationFrame(frame);
    visibleMedia.forEach(item => { if (item.tagName === 'VIDEO') item.pause(); });
  };
}

function bindInteractions(){
const disposers=[entranceMotion(),aboutStackPanels(),galleryMotion()];
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('[data-lightbox]').forEach(b=>b.addEventListener('click',()=>{const key=b.dataset.lightbox,isVideo=A[key].endsWith('.mp4');let media=document.querySelector('#lightbox-image');const replacement=document.createElement(isVideo?'video':'img');replacement.id='lightbox-image';replacement.src=A[key];if(isVideo){replacement.controls=true;replacement.autoplay=true;replacement.loop=true;replacement.muted=true;replacement.playsInline=true;replacement.setAttribute('aria-label',b.dataset.caption||'Project animation')}else replacement.alt=b.dataset.caption||'';media.replaceWith(replacement);document.querySelector('#lightbox-caption').textContent=b.dataset.caption||'';requestAnimationFrame(()=>{if(!dialog.open)dialog.showModal();dialog.scrollTop=0})}));
document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-filter]').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b))});document.querySelectorAll('[data-category]').forEach(x=>x.hidden=b.dataset.filter!=='All'&&x.dataset.category!==b.dataset.filter)});
document.querySelectorAll('[data-copy]').forEach(button => {
  if (!navigator.clipboard?.writeText) return;
  button.hidden = false;
  button.onclick = async () => {
    try {
      await navigator.clipboard.writeText('shubhamshinde52@gmail.com');
      button.textContent = 'Email copied';
    } catch {
      button.textContent = 'Select the address above to copy';
    }
  };
});
document.querySelectorAll('[data-top]').forEach(b=>b.onclick=e=>{e.preventDefault();window.scrollTo({top:0,behavior:reduced?'instant':'smooth'})});
routeCleanup=()=>disposers.forEach(fn=>fn());}
document.querySelectorAll('.dialog-close').forEach(b=>b.onclick=()=>b.closest('dialog').close());[dialog,searchDialog].forEach(d=>d.addEventListener('click',e=>{if(e.target!==d)return;const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}));
dialog.addEventListener('close',()=>{const v=dialog.querySelector('video');if(v){v.pause();v.removeAttribute('src');v.load()}});
const searchInput=document.querySelector('#search-input'),searchResults=document.querySelector('#search-results');
function chatReply(question){
 const q=question.toLowerCase();
 const project=PROJECTS.find(p=>q.includes(p.title.toLowerCase())||q.includes(p.id)|| (p.id==='bhabha'&&q.includes('homi')) || (p.id==='vibe'&&q.includes('vibe')));
 if(project)return {text:[project.title+' — '+project.desc, 'Role: '+project.role, project.body, project.ownership?'Ownership: '+project.ownership+' (selected design work)':''].filter(Boolean).join('\n\n'),projects:[project]};
 if(/prachyam/.test(q))return {text:'At Prachyam, Shubham worked in creative leadership and art direction across documentary visuals, motion, Indiclass identity and brochure design. See each project for his contribution.',projects:PROJECTS.filter(p=>['bhabha','lachit','indiclass','brochure'].includes(p.id))};
 if (/\b(agenc(?:y|ies)|studio(?:s)?|freelanc\w*|remote(?:ly)?|time ?zones?|overlap|international|australia(?:n)?|usa|united states)\b/.test(q) || /\bUS\b/.test(question)) {
  return {
   text: 'Shubham is based in Bengaluru, India (UTC+5:30). He takes on selected remote projects for founders, marketing teams and studios. Send your brief, time zone and target date to check fit and availability.',
   projects: PROJECTS.filter(p => ['wizcrm', 'daulat', 'ecolab'].includes(p.id)),
   contact: true,
  };
 }
 if (/contact|email|hire|availability|available|budget|price|cost/.test(q)) {
  return {text: 'Email Shubham with a link to your current site or brief, the work you need and your target date. He can then confirm scope, availability and pricing.', contact:true};
 }
 const category=/brand|logo|identity/.test(q)?'Brand identity':/web|digital|website/.test(q)?'Web & digital':/film|motion|animation/.test(q)?'Film & motion':/social|campaign|advertis/.test(q)?'Advertising & social':/print|brochure|editorial/.test(q)?'Editorial & print':null;
 if(category)return {text:'Here are Shubham’s '+category.toLowerCase()+' projects. Open a case study to explore the visuals, role and contribution.',projects:PROJECTS.filter(p=>p.category===category)};
 if(/role|contribut|team|solo|yourself|your work|yourself|about|who|experience|skills|what.*do/.test(q))return {text:'Shubham Shinde works across brand identity, film and motion, and web design. He is currently Graphic Design Lead at WizCommerce. His work includes creative leadership and art direction at Prachyam, and visual design and direction for Ecolab. See each project for his contribution. Solace is his own project.',projects:PROJECTS.filter(p=>['bhabha','ecolab','solace'].includes(p.id))};
 if(/hello|^hi[! .]*$|^hey/.test(q))return {text:'Hello! Ask about a project, Shubham’s role, or a type of work such as brand identity, motion or websites.'};
 return {text:'I don’t have that detail in the portfolio. Try a project name, ask about Shubham’s role at Prachyam, or explore brand identity, motion and web work. For anything else, you can ask Shubham directly.',contact:true};
}
function addChatMessage(text,user=false,result={}){
 const item=document.createElement('div');item.className='chat-message'+(user?' chat-user':'');
 const label=document.createElement('small');label.textContent=user?'YOU':'PORTFOLIO GUIDE';const body=document.createElement('p');body.textContent=text;item.append(label,body);
 if(result.projects?.length){const links=document.createElement('div');links.className='chat-projects';result.projects.forEach(p=>{const a=document.createElement('a');a.href='project/'+p.id+'/';a.textContent=p.title;a.onclick=()=>searchDialog.close();links.append(a)});item.append(links)}
 if(result.contact){const a=document.createElement('a');a.href='mailto:shubhamshinde52@gmail.com';a.textContent='Email Shubham';item.append(a)}
 searchResults.append(item);searchResults.scrollTop=searchResults.scrollHeight;
}
function sendQuestion(question){const text=question.trim();if(!text)return;addChatMessage(text,true);const answer=chatReply(text);addChatMessage(answer.text,false,answer);searchInput.value='';searchInput.focus()}
document.querySelector('#chat-form').onsubmit=e=>{e.preventDefault();sendQuestion(searchInput.value)};
document.querySelectorAll('.chat-examples button').forEach(b=>b.onclick=()=>sendQuestion(b.textContent));
function openSearch(){document.querySelector('.main-nav').classList.remove('mobile-open');document.querySelector('#menu-toggle').setAttribute('aria-expanded','false');searchDialog.showModal();searchInput.focus()}
document.querySelector('#search-toggle').onclick=openSearch;document.querySelector('#mobile-search').onclick=openSearch;document.querySelector('.skip-link').onclick=e=>{e.preventDefault();app.focus();};document.addEventListener('keydown',e=>{if(e.key==='Escape'){document.querySelector('.main-nav').classList.remove('mobile-open');document.querySelector('#menu-toggle').setAttribute('aria-expanded','false')}if(e.key==='/'&&!['INPUT','TEXTAREA'].includes(document.activeElement.tagName)&&!document.querySelector('dialog[open]')){e.preventDefault();openSearch()}});document.querySelector('#menu-toggle').onclick=()=>{const n=document.querySelector('.main-nav'),open=n.classList.toggle('mobile-open');document.querySelector('#menu-toggle').setAttribute('aria-expanded',String(open))};let navigationVersion=0;
function migrateLegacyRoute(){
 const legacy=location.hash.match(/^#\/(.*)$/);if(!legacy)return false;
 const route=legacy[1].replace(/\/$/,'');
 const destination=route==='approach'?'about/':route==='home'||route===''?'./':route+'/';
 if(!/^(?:about|work|studies|approach|home|project\/[a-z0-9-]+)?$/.test(route))return false;
 location.replace(new URL(destination,document.baseURI).href);return true;
}
window.addEventListener('hashchange',migrateLegacyRoute);
if(!migrateLegacyRoute()){refineIcons();bindInteractions();}



(()=>{
 const root=document.documentElement;
 const sizeGalleries=()=>root.style.setProperty('--gallery-viewport',root.clientWidth+'px');
 sizeGalleries();
 new ResizeObserver(sizeGalleries).observe(root);
 window.addEventListener('resize',sizeGalleries,{passive:true});
})();


document.addEventListener('click',e=>{const button=e.target.closest('[data-case-jump]');if(!button)return;const target=document.getElementById(button.dataset.caseJump);if(!target)return;target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});target.focus({preventScroll:true});});

try{localStorage.removeItem('shubham-button-finish');delete document.documentElement.dataset.buttonFinish;}catch(e){}
