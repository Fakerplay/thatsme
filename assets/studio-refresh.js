/* Studio refresh: scripts for the logo-era sections (testimonials band, closing call to action, footer). No dependencies. */
/* Halftone dot field on a canvas, used behind the testimonials band and the footer (.sr-testi, .sr-foot) and inside any element marked data-sr-dots. Soft drifting blobs, a glow that follows the pointer and slow ripple rings; dot size and brightness follow the field, with Bayer dither at the faint edges. */
(function(){const still=matchMedia('(prefers-reduced-motion: reduce)');const B=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
 const P=new Uint8Array(512);for(let i=0;i<256;i++)P[i]=i;let sd=7;for(let i=255;i>0;i--){sd=(sd*16807)%2147483647;const j=sd%(i+1),t=P[i];P[i]=P[j];P[j]=t;}for(let i=0;i<256;i++)P[i+256]=P[i];
 const vn=(x,y)=>{const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf),a=P[(P[xi&255]+yi)&255],b=P[(P[(xi+1)&255]+yi)&255],c=P[(P[xi&255]+yi+1)&255],d=P[(P[(xi+1)&255]+yi+1)&255];return (a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v)/255;};
 let px=-1e4,py=-1e4,down=0,lastT=0;
 addEventListener('pointermove',e=>{px=e.clientX;py=e.clientY;});addEventListener('pointerdown',e=>{px=e.clientX;py=e.clientY;down=performance.now();});
 function paint(el,now,big){let c=el.querySelector(':scope>canvas.pxb');
  if(!c){c=document.createElement('canvas');c.className='pxb';c.setAttribute('aria-hidden','true');el.prepend(c);c._s={rip:[],gx:0,gy:0,gl:0,inside:false,auto:now-Math.random()*4000,seed:Math.random()*90,done:false,down:0};}
  const r=el.getBoundingClientRect(),S=c._s;if(r.bottom<0||r.top>innerHeight||!r.width)return;if(still.matches&&S.done)return;
  const w=Math.round(r.width),h=Math.round(r.height),dpr=Math.min(devicePixelRatio||1,2);if(c.width!==w*dpr||c.height!==h*dpr){c.width=w*dpr;c.height=h*dpr;}
  const g=c.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,w,h);g.fillStyle=big?'#fff':getComputedStyle(el).color;
  const lx=px-r.left,ly=py-r.top,inside=lx>=0&&ly>=0&&lx<=w&&ly<=h;
  if(inside&&!S.inside){S.rip.push([lx,ly,now]);S.gx=lx;S.gy=ly;}if(inside&&down>S.down){S.down=down;S.rip.push([lx,ly,now]);}S.inside=inside;
  if(inside){S.gx+=(lx-S.gx)*.14;S.gy+=(ly-S.gy)*.14;}S.gl+=((inside&&!still.matches?1:0)-S.gl)*.08;
  if(big&&!still.matches&&now-S.auto>5200){S.auto=now;S.rip.push([w*(.15+Math.random()*.7),h*(.2+Math.random()*.6),now]);}
  if(S.rip.length>5)S.rip.shift();S.rip=S.rip.filter(q=>now-q[2]<3200);
  const cell=big?5:4,t=(still.matches?3:now/1000)+S.seed,cols=Math.ceil(w/cell),rows=Math.ceil(h/cell),ph=w<520,f1=big?(ph?.006:.0034):.011,f2=big?(ph?.013:.0078):.026,gr=big?13000:2400,rs=big?210:150,rw=big?1500:420;
  for(let j=0;j<rows;j++){const y=j*cell+1,ey=big?Math.min(1,Math.min(y,h-y)/(h*.14)):1;for(let i=0;i<cols;i++){const x=i*cell+1;
    const n=vn(x*f1+t*.05,y*f1-t*.03)*.66+vn(x*f2-t*.04,y*f2+t*.06)*.34;
    let k=(n-(big?.47:.43))/.2;k=k<0?0:k>1?1:k;let I=k*k*(3-2*k)*(big?.5:.42);
    if(S.gl>.01){const dx=x-S.gx,dy=y-S.gy;I+=Math.exp(-(dx*dx+dy*dy)/gr)*(big?.85:.6)*S.gl;}
    for(const q of S.rip){const a=(now-q[2])/1000,d=Math.hypot(x-q[0],y-q[1])-a*rs;I+=Math.exp(-d*d/rw)*.5*Math.max(0,1-a/3.2);}
    if(big){const cx=(x-w/2)/(w*(ph?.56:.3)),cy=(y-h/2)/(h*.44),calm=Math.min(1,cx*cx+cy*cy);I*=(.4+.6*calm)*ey;}
    if(I<=.02||I<(B[(i&3)+((j&3)<<2)]+.5)/16*.34)continue;if(I>1)I=1;
    const z=(big?.9:.8)+I*(big?2.1:1.7);g.globalAlpha=(.1+I*.72)*(big?1:.8);g.fillRect(x-z/2,y-z/2,z,z);}}
  g.globalAlpha=1;S.done=true;}
 function frame(now){requestAnimationFrame(frame);if(now-lastT<33)return;lastT=now;document.querySelectorAll('.sr-testi,.sr-foot,.main-nav.mobile-open').forEach(s=>paint(s,now,true));document.querySelectorAll('[data-sr-dots]').forEach(b=>paint(b,now,false));}
 requestAnimationFrame(frame);})();

/* Every primary button carries the dot field: mark them so the painter above picks them up. */
document.querySelectorAll('.btn,.header-contact,.career-resume,.case-index-primary,.jr-cta').forEach(b=>b.setAttribute('data-sr-dots',''));

/* Closing call to action: six coins revolve on a tight tilted orbit, each tumbling slightly. Still under reduced motion. */
(function(){const still=matchMedia('(prefers-reduced-motion: reduce)'),t0=performance.now();
 function place(now){requestAnimationFrame(place);const st=document.querySelector('.sr-coins');if(!st)return;const r=st.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
  const cs=st.querySelectorAll('.sr-coin'),n=cs.length,k=parseFloat(getComputedStyle(st).getPropertyValue('--k'))||1,rx=150*k,ry=20*k,base=still.matches?.5:(now-t0)/14000*Math.PI*2;
  cs.forEach((c,i)=>{const a=base+i/n*Math.PI*2,x=Math.sin(a)*rx,z=Math.cos(a),y=z*ry+Math.sin(a*2+i)*8*k,sc=.84+z*.2;
   c.style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px) scale('+sc.toFixed(3)+') rotate('+(Math.sin(a+i*1.3)*16).toFixed(1)+'deg) rotateY('+(-Math.sin(a)*34).toFixed(1)+'deg) rotateX('+(12+Math.cos(a+i)*10).toFixed(1)+'deg)';
   c.style.zIndex=String(Math.round(z*100)+100);c.style.filter=z<.1?'blur('+((.1-z)*7.5*k).toFixed(1)+'px)':'none';c.style.opacity=z<0?(1+z*.18).toFixed(2):'1';c.style.setProperty('--p',(48+Math.sin(a*2+i)*24).toFixed(1)+'%');});}
 requestAnimationFrame(place);})();

/* Testimonial carousel: centre quote in focus, neighbours faded and blurred. Arrows step it; it advances on its own unless the pointer is over the band or motion is reduced. */
(function(){const car=document.querySelector('.sr-tcar');if(!car)return;const still=matchMedia('(prefers-reduced-motion: reduce)'),band=car.closest('.sr-testi');let last=0;
 function lay(anim){const qs=car.querySelectorAll('.sr-tq'),n=qs.length,a=+car.dataset.i,half=Math.floor(n/2),w=qs[0].offsetWidth+56;
  qs.forEach((q,i)=>{let p=((i-a)%n+n)%n;if(p>half)p-=n;const was=+(q.dataset.p||p);q.style.transition=(anim&&!still.matches&&Math.abs(was-p)<=1)?'':'none';q.dataset.p=p;q.style.transform='translateX(calc(-50% + '+(p*w)+'px))';q.classList.toggle('on',p===0);q.style.visibility=Math.abs(p)>3?'hidden':'visible';q.setAttribute('aria-hidden',String(p!==0));});}
 function step(d){const n=car.querySelectorAll('.sr-tq').length;car.dataset.i=String(((+car.dataset.i+d)%n+n)%n);lay(true);}
 band.addEventListener('click',e=>{const b=e.target.closest('[data-sr-step]');if(!b)return;step(+b.dataset.srStep);last=0;});
 lay(false);let w=car.clientWidth;
 setInterval(()=>{if(car.clientWidth!==w){w=car.clientWidth;lay(false);}if(still.matches||band.matches(':hover')||document.hidden)return;if(++last%14===0)step(1);},250);})();

/* Phone menu: the site's own script toggles .mobile-open on the nav. Here the button is relabelled, page scrolling is locked while the panel is open, and a tap on a link closes it. */
(function(){const nav=document.querySelector('.main-nav'),btn=document.getElementById('menu-toggle');if(!nav||!btn)return;
 const sync=()=>{const open=nav.classList.contains('mobile-open');btn.textContent=open?'Close':'Menu';document.documentElement.style.overflow=open?'hidden':'';};
 new MutationObserver(sync).observe(nav,{attributes:true,attributeFilter:['class']});
 addEventListener('resize',()=>{if(innerWidth>1000&&nav.classList.contains('mobile-open')){nav.classList.remove('mobile-open');btn.setAttribute('aria-expanded','false');}});})();
