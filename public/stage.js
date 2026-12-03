/* THE STAGE: the site's motion, for every page (src/layouts/Site.astro loads it).
   Moved from the old one-page site and made to run with whatever sections a
   page has: each part starts only when its markup is on the page, so an owner
   can add, drop or reorder sections in BackGold without breaking another.

   - the playhead (gold scroll line) and the nav's height
   - the hero stage (Hero · Cover): the lighting rig, the Capitol, the
     scramble, the spectrum, and the house lights coming up, on scroll or
     on their own after a beat, and staying up; the copy's fit to the
     stage, the bumper that stops a scroll on the stage's last frame, and
     the runway folding away once the lights are up
   - the waveform in the record's pull quote
   - the dance floor drawn behind the donate section
   - the county tour (Map · Directory): hover, pin, and the scroll to the form
   - the Pit's entrances (any [data-pit-open]); public/pit.js is the Pit
   - party mode, the Konami code, the seven clicks on the mark, the hidden track
   - the marquee's lane, doubled so it loops
   - the anchors #crew and #donate on BackGold's own form and donate frames,
     and the frames' height when they ask for it */
(function(){
  const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const GOLD='#C9A227',HOT='#F5D77C';
  const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
  const dpr=Math.min(2,devicePixelRatio||1);
  const PIT=window.PIT||null;
  const smooth=()=>({behavior:reduce?'auto':'smooth',block:'start'});

  /* nav height → sticky offset */
  const nav=$('#nav');function setNav(){if(nav)document.documentElement.style.setProperty('--navh',nav.offsetHeight+'px')}setNav();addEventListener('resize',setNav);

  /* playhead */
  const ph=$('#playhead i'),pb=$('#playhead b');
  function play(){if(!ph)return;const h=document.documentElement;const p=h.scrollTop/(h.scrollHeight-h.clientHeight||1);ph.style.width=(p*100)+'%';pb.style.left=(p*100)+'%';}
  addEventListener('scroll',play,{passive:true});play();

  /* anchors on BackGold's frames: the sign-up form is #crew, the donate frame #donate */
  [['FormBlock','crew'],['Donate','donate']].forEach(([type,id])=>{if(document.getElementById(id))return;const s=$(`.bg-section[data-type="${type}"]`)||$(`[data-type="${type}"]`);if(s)s.id=id;});
  if(location.hash.length>1){const t=document.getElementById(decodeURIComponent(location.hash.slice(1)));if(t)setTimeout(()=>t.scrollIntoView({block:'start'}),60);}

  /* frames from BackGold say how tall they want to be */
  addEventListener('message',e=>{if(!/^https:\/\/([a-z0-9-]+\.)?backgold\.com$/.test(e.origin))return;
    const f=$$('iframe').find(x=>x.contentWindow===e.source);if(!f)return;
    const d=e.data||{};if(d.type==='givegold:resize'&&d.height>0)f.style.height=d.height+'px';});

  /* ---------- the stage: capitol podium under a dying rig ---------- */
  const scene=$('#scene'),pin=$('[data-stage-pin]'),stageEl=$('#heroStage');
  if(scene&&pin&&stageEl){
  const sc=scene.getContext('2d');
  const NF=9,FX=[];for(let i=0;i<NF;i++)FX.push({u:0.08+i*(0.84/(NF-1)),h:Math.random()*360,i:0,tx:0.5});
  let locked=false,prog=0,lastY=scrollY,lastFlash=0,visible=true,raf=null,scrambled=false;
  const hsl2rgb=(h,s,l)=>{s/=100;l/=100;const k=n=>(n+h/30)%12,a=s*Math.min(l,1-l),f=n=>l-a*Math.max(-1,Math.min(k(n)-3,Math.min(9-k(n),1)));return [f(0)*255,f(8)*255,f(4)*255];};
  const lerpHue=(a,b,w)=>{const d=((b-a+540)%360)-180;return (a+d*w+360)%360};
  function flash(n,strength){const t=performance.now();if(t-lastFlash<320)return;lastFlash=t;  /* capped at ~3 flashes/sec */
    for(let k=0;k<n;k++){const f=FX[Math.floor(Math.random()*NF)];f.h=lerpHue(Math.random()*360,45,Math.pow(prog,1.4));f.i=Math.max(f.i,(strength||1)*(1-prog*0.45));f.tx=f.u+(Math.random()-.5)*0.28;}}
  function render(){
    if(!visible){raf=null;return}
    const W=scene.clientWidth,H=scene.clientHeight;
    if(scene.width!==Math.floor(W*dpr)||scene.height!==Math.floor(H*dpr)){scene.width=Math.floor(W*dpr);scene.height=Math.floor(H*dpr);}
    const c=sc;c.setTransform(dpr,0,0,dpr,0,0);
    for(const f of FX){if(locked){f.h=lerpHue(f.h,45,.12);f.i+=(.5-f.i)*.08;f.tx+=(f.u-f.tx)*.05;}else f.i*=.9;}
    c.globalCompositeOperation='source-over';
    const bg=c.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#050507');bg.addColorStop(1,'#0b0b0e');c.fillStyle=bg;c.fillRect(0,0,W,H);
    const trussY=H*.11,floorY=H*.80;
    /* ambient = weighted mix of fixture colors */
    let r=0,g=0,b=0,wsum=0;for(const f of FX){if(f.i<.01)continue;const [fr,fg,fb]=hsl2rgb(f.h,locked?70:100,locked?62:60);r+=fr*f.i;g+=fg*f.i;b+=fb*f.i;wsum+=f.i;}
    const amb=wsum>0?[r/wsum,g/wsum,b/wsum]:[201,162,39];const ambA=clamp(wsum/2.2,0,1);
    const rgba=(a,m)=>`rgba(${amb[0]|0},${amb[1]|0},${amb[2]|0},${a*(m===undefined?1:m)})`;
    /* beams */
    c.globalCompositeOperation='lighter';
    for(const f of FX){if(f.i<.02)continue;const x=f.u*W,tx=f.tx*W,sp=W*.045+f.i*W*.02;const col=`hsla(${f.h},${locked?70:100}%,60%,`;
      const gr=c.createLinearGradient(x,trussY,tx,floorY);gr.addColorStop(0,col+(f.i*.5)+')');gr.addColorStop(.6,col+(f.i*.18)+')');gr.addColorStop(1,col+'0)');
      c.fillStyle=gr;c.beginPath();c.moveTo(x-3,trussY);c.lineTo(x+3,trussY);c.lineTo(tx+sp,floorY);c.lineTo(tx-sp,floorY);c.closePath();c.fill();
      const rg=c.createRadialGradient(tx,floorY,0,tx,floorY,sp*1.8);rg.addColorStop(0,col+(f.i*.55)+')');rg.addColorStop(1,col+'0)');c.fillStyle=rg;c.beginPath();c.ellipse(tx,floorY,sp*1.8,sp*.5,0,0,Math.PI*2);c.fill();
      const lg=c.createRadialGradient(x,trussY,0,x,trussY,18);lg.addColorStop(0,col+(f.i*.9)+')');lg.addColorStop(1,col+'0)');c.fillStyle=lg;c.beginPath();c.arc(x,trussY,18,0,Math.PI*2);c.fill();}
    c.globalCompositeOperation='source-over';
    /* capitol: wings, base, drum, dome, lantern */
    const cx=W*.5;const B=(x,y,w,h)=>{c.fillRect(x,y,w,h);c.strokeRect(x+.5,y+.5,w,h);};
    c.lineWidth=1;c.fillStyle='#0a0a0d';c.strokeStyle=rgba(.55,ambA);
    const wingW=W*.26,wingY=H*.60;B(cx-W*.32-wingW/2,wingY,wingW,floorY-wingY);B(cx+W*.32-wingW/2,wingY,wingW,floorY-wingY);
    const baseW=W*.34,baseY=H*.52;B(cx-baseW/2,baseY,baseW,floorY-baseY);
    const drumW=W*.15,drumY=H*.38;B(cx-drumW/2,drumY,drumW,baseY-drumY);
    c.beginPath();c.moveTo(cx-drumW/2-W*.015,drumY);c.lineTo(cx+drumW/2+W*.015,drumY);c.stroke();
    c.beginPath();c.arc(cx,drumY,drumW*.56,Math.PI,Math.PI*2);c.fill();c.stroke();
    B(cx-W*.012,drumY-drumW*.56-H*.05,W*.024,H*.05);c.beginPath();c.arc(cx,drumY-drumW*.56-H*.05,W*.014,Math.PI,Math.PI*2);c.fill();c.stroke();
    /* columns */
    c.strokeStyle=rgba(.35,ambA);for(let i=0;i<=10;i++){const x=cx-baseW/2+baseW*(i/10);c.beginPath();c.moveTo(x,baseY+H*.03);c.lineTo(x,floorY-H*.02);c.stroke();}
    for(let i=0;i<=6;i++){const x=cx-drumW/2+drumW*(i/6);c.beginPath();c.moveTo(x,drumY+H*.01);c.lineTo(x,baseY-H*.01);c.stroke();}
    /* steps */
    for(let i=0;i<4;i++){c.strokeStyle=rgba(.25-i*.04,ambA);c.beginPath();c.moveTo(cx-baseW/2-i*W*.02,floorY-i*4);c.lineTo(cx+baseW/2+i*W*.02,floorY-i*4);c.stroke();}
    /* stage floor grid */
    c.strokeStyle=rgba(.16,Math.max(.25,ambA));
    for(let i=-14;i<=14;i++){c.beginPath();c.moveTo(cx+i*W*.12,H);c.lineTo(cx+i*W*.02,floorY);c.stroke();}
    for(let k=1;k<=8;k++){const t=Math.pow(k/8,2);const y=floorY+(H-floorY)*t;c.strokeStyle=rgba(.05+t*.2,Math.max(.25,ambA));c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke();}
    /* podium (front, center) */
    const pw=W*.10,ph2=H*.17,py=floorY+H*.04;
    c.fillStyle='#09090c';c.strokeStyle=rgba(.75,Math.max(.35,ambA));c.lineWidth=1.2;
    c.beginPath();c.moveTo(cx-pw*.42,py-ph2);c.lineTo(cx+pw*.42,py-ph2);c.lineTo(cx+pw*.55,py);c.lineTo(cx-pw*.55,py);c.closePath();c.fill();c.stroke();
    c.beginPath();c.moveTo(cx-pw*.48,py-ph2-6);c.lineTo(cx+pw*.48,py-ph2-6);c.lineTo(cx+pw*.42,py-ph2);c.lineTo(cx-pw*.42,py-ph2);c.closePath();c.fill();c.stroke();
    /* seal: double ring + star */
    const sy=py-ph2*.5,sr=pw*.19;c.strokeStyle=rgba(.8,Math.max(.35,ambA));c.beginPath();c.arc(cx,sy,sr,0,Math.PI*2);c.stroke();c.beginPath();c.arc(cx,sy,sr*.72,0,Math.PI*2);c.stroke();
    c.fillStyle=rgba(.8,Math.max(.35,ambA));c.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?sr*.2:sr*.48;c.lineTo(cx+Math.cos(a)*rr,sy+Math.sin(a)*rr);}c.closePath();c.fill();
    /* mics */
    c.strokeStyle=rgba(.7,Math.max(.35,ambA));c.lineWidth=1;[-1,1].forEach(s=>{c.beginPath();c.moveTo(cx+s*pw*.12,py-ph2-6);c.lineTo(cx+s*pw*.3,py-ph2-H*.07);c.stroke();c.beginPath();c.arc(cx+s*pw*.3,py-ph2-H*.07,3,0,Math.PI*2);c.fillStyle=rgba(.9,Math.max(.35,ambA));c.fill();});
    /* truss + fixtures */
    c.strokeStyle='rgba(247,244,236,.14)';c.lineWidth=1;c.beginPath();c.moveTo(W*.04,trussY-8);c.lineTo(W*.96,trussY-8);c.moveTo(W*.04,trussY+8);c.lineTo(W*.96,trussY+8);c.stroke();
    for(let i=0;i<40;i++){const x=W*.04+i*(W*.92/40);c.beginPath();c.moveTo(x,trussY-8);c.lineTo(x+W*.023,trussY+8);c.stroke();}
    for(const f of FX){const x=f.u*W;c.fillStyle='#111115';c.fillRect(x-7,trussY+8,14,12);c.fillStyle=f.i>.02?`hsla(${f.h},100%,70%,${.4+f.i*.6})`:'rgba(247,244,236,.08)';c.fillRect(x-4,trussY+16,8,3);}
    /* haze + vignette */
    const vg=c.createRadialGradient(cx,H*.5,H*.2,cx,H*.5,H*.95);vg.addColorStop(0,'rgba(7,7,9,0)');vg.addColorStop(1,'rgba(7,7,9,.75)');c.fillStyle=vg;c.fillRect(0,0,W,H);
    raf=requestAnimationFrame(render);
  }
  function onScroll(){
    const total=Math.max(1,pin.offsetHeight-stageEl.offsetHeight);prog=clamp(-pin.getBoundingClientRect().top/total,0,1);
    const dy=Math.abs(scrollY-lastY);lastY=scrollY;
    if(!reduce&&!locked&&dy>2)flash(1+Math.min(2,Math.floor(dy/70)),1);
    if(prog>=.78&&!locked)lock();
    if(!locked)arm();else if(!folded)settle();}
  function lock(){locked=true;clearTimeout(idle);stageEl.classList.add('locked');document.documentElement.classList.add('lit');if(!scrambled){scrambled=true;$$('[data-scramble]').forEach((el,i)=>setTimeout(()=>scramble(el),300+i*140));}settle();}
  /* The lights come up on their own: a visitor who does not scroll gets the lit stage after a beat, and once
     they are up they stay up, so the top of the page is the whole hero from then on. */
  const BEAT=1800;let idle=null;
  function arm(){clearTimeout(idle);if(!reduce)idle=setTimeout(()=>{if(locked)return;if(visible)lock();else arm();},BEAT);}
  /* The runway: the tall pin gives a first scroll room to bring the lights up. With them up it has done its
     job, so at the next pause in scrolling it is folded away (murta.css, .stage-set) and the page is held
     exactly where it was: the hero is then one screen, and nobody scrolls through a stage that no longer changes. */
  let folded=reduce,settleT=null;
  function settle(){if(folded)return;clearTimeout(settleT);settleT=setTimeout(fold,260);}
  function fold(){if(folded)return;folded=true;
    const y=scrollY,from=pin.getBoundingClientRect().top+y-(parseFloat(getComputedStyle(stageEl).top)||0),run=pin.offsetHeight-stageEl.offsetHeight;
    document.documentElement.classList.add('stage-set');scrollTo({top:y-clamp(y-from,0,run),behavior:'instant'});}
  addEventListener('scroll',onScroll,{passive:true});
  new IntersectionObserver(en=>{visible=en[0].isIntersecting;if(visible&&!raf)render();}).observe(stageEl);
  setInterval(()=>{if(!locked&&visible&&!reduce&&prog<.35)flash(1,.6)},1700);  /* the set's last flickers at rest */
  render();
  if(reduce){lock();}else{onScroll();arm();}

  /* fit: when the owner's copy is taller than the stage, shed a step at a time (src/styles/murta.css, .fit-1 to .fit-3) */
  const copy=$('.hero-content',stageEl),FIT=['fit-1','fit-2','fit-3'];
  function fit(){if(!copy)return;stageEl.classList.remove(...FIT);for(const f of FIT){if(copy.offsetTop>=20)break;stageEl.classList.add(f);}}
  fit();addEventListener('resize',fit);addEventListener('load',fit);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);

  /* the bumper: a wheel or trackpad scroll that would run past the stage's last frame stops on it once, in
     either direction, holds while the wheel is still spinning, then lets go. Touch is stopped by scroll snap
     (murta.css); keys, the scrollbar and the menus' jumps are left alone. */
  if(!reduce){
    const QUIET=160,MIN=380,MAX=1300;let held=0,lastWheel=0,aim=0;
    const bumpY=()=>Math.round(pin.getBoundingClientRect().top+scrollY+pin.offsetHeight-stageEl.offsetHeight-(parseFloat(getComputedStyle(stageEl).top)||0));
    const stop=(b,t)=>{held=t;scrollTo({top:b,behavior:'instant'});};
    function onWheel(e){
      if(e.ctrlKey||e.defaultPrevented||Math.abs(e.deltaX)>Math.abs(e.deltaY)||document.documentElement.classList.contains('pit-open'))return;
      const t=performance.now(),b=bumpY(),y=scrollY,gap=t-lastWheel;lastWheel=t;
      if(held){if(t-held<MAX&&(t-held<MIN||gap<QUIET)){e.preventDefault();if(y!==b)scrollTo({top:b,behavior:'instant'});return}held=0;aim=y;}
      const d=e.deltaY*(e.deltaMode===1?40:e.deltaMode===2?innerHeight:1);
      /* a smooth wheel scroll lags its target, so aim at where the wheel is sending the page, not where it is */
      aim=(gap<250&&Math.sign(aim-y)===Math.sign(d)?aim:y)+d;
      if((y<b-1&&aim>=b)||(y>b+1&&aim<=b)){e.preventDefault();aim=b;stop(b,t);}
    }
    let wheelOn=false;
    new IntersectionObserver(en=>{const on=en[0].isIntersecting;if(on===wheelOn)return;wheelOn=on;
      if(on)addEventListener('wheel',onWheel,{passive:false});else removeEventListener('wheel',onWheel);},{rootMargin:'100% 0px'}).observe(pin);
  }

  /* ---------- spectrum under the stage (idle synth; live from the Pit) ---------- */
  const sp=$('#spectrum');
  if(sp){
  const spc=sp.getContext('2d');let fft=null,t0=performance.now();
  function sizeSp(){sp.width=sp.clientWidth*dpr;sp.height=72*dpr;spc.setTransform(dpr,0,0,dpr,0,0);}sizeSp();addEventListener('resize',sizeSp);
  function spectrum(){if(!visible){requestAnimationFrame(spectrum);return}
    const W=sp.clientWidth,H=72,n=Math.max(24,Math.floor(W/14)),gap=4,bw=(W-gap*(n-1))/n;spc.clearRect(0,0,W,H);
    const an=PIT&&PIT.isPlaying()?PIT.analyser():null;if(an){if(!fft||fft.length!==an.frequencyBinCount)fft=new Uint8Array(an.frequencyBinCount);an.getByteFrequencyData(fft);}
    const time=(performance.now()-t0)/1000;const gold=locked||an;
    for(let i=0;i<n;i++){let v;
      if(an){v=fft[Math.floor(Math.pow(i/n,1.6)*fft.length*.5)]/255;}
      else{v=(reduce?.25:.18+.22*Math.abs(Math.sin(time*1.3+i*.35))*Math.abs(Math.sin(time*.4+i*.08))+.06*Math.sin(time*5+i));}
      if(!locked&&!an)v*=.5;
      const h=Math.max(2,v*H),x=i*(bw+gap);spc.fillStyle=gold?(v>.72?HOT:GOLD):'rgba(247,244,236,.5)';spc.globalAlpha=.45+v*.55;
      for(let y=H;y>H-h;y-=4)spc.fillRect(x,y-3,bw,2);}
    spc.globalAlpha=1;requestAnimationFrame(spectrum);}
  spectrum();
  }
  }

  /* ---------- glyph scramble ---------- */
  const glyphs='ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#%&<>/';
  function scramble(el){const final=el.textContent;let frame=0;const total=reduce?1:30;
    const tick=()=>{frame++;let out='';for(let i=0;i<final.length;i++){const ch=final[i];if(ch===' '){out+=' ';continue}const reveal=(frame/total)*final.length*1.4;out+=i<reveal?ch:glyphs[Math.floor(Math.random()*glyphs.length)];}
      el.textContent=out;if(frame<total)requestAnimationFrame(tick);else el.textContent=final;};tick();}

  /* ---------- waveform in the pull quote ---------- */
  $$('[data-wave]').forEach(p=>{let d='M0 27';for(let x=0;x<=120;x+=2){const y=27+Math.sin(x/4.5)*Math.sin(x/19)*20;d+=` L${x} ${y.toFixed(1)}`;}p.setAttribute('d',d);});

  /* ---------- the dance floor behind the donate section ---------- */
  $$('[data-type="Donate"]').forEach(host=>{
    const floor=document.createElement('canvas');floor.className='floor';floor.setAttribute('aria-hidden','true');host.prepend(floor);
    function drawFloor(){
      const W=floor.clientWidth||1200,H=floor.clientHeight||500;floor.width=W*dpr;floor.height=H*dpr;const c=floor.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);
    c.clearRect(0,0,W,H);const hz=H*.35,cx=W*.5;c.lineWidth=1;
    for(let i=-18;i<=18;i++){c.strokeStyle='rgba(201,162,39,.18)';c.beginPath();c.moveTo(cx+i*W*.1,H);c.lineTo(cx+i*W*.01,hz);c.stroke();}
    for(let k=1;k<=10;k++){const t=Math.pow(k/10,2);const y=hz+(H-hz)*t;c.strokeStyle=`rgba(201,162,39,${.05+t*.25})`;c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke();}
    const g=c.createLinearGradient(0,hz,0,H);g.addColorStop(0,'rgba(7,7,9,.9)');g.addColorStop(1,'rgba(7,7,9,0)');c.fillStyle=g;c.fillRect(0,hz-1,W,H-hz);}
    drawFloor();let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(drawFloor,200)});
  });

  /* ---------- counties ---------- */
  const now=$('[data-now]'),buttons=$$('[data-county]');
  let pinned=null;try{pinned=localStorage.getItem('murta.county')}catch(e){}
  buttons.forEach(b=>{const c=b.dataset.county,st=b.dataset.status;
    if(pinned===c)b.classList.add('pinned');
    if(now){b.addEventListener('mouseenter',()=>now.textContent=`Now playing — ${c} County${st?' · '+st.toLowerCase():''}`);
      b.addEventListener('focus',()=>now.textContent=`Now playing — ${c} County`);}
    b.addEventListener('click',()=>{buttons.forEach(x=>x.classList.remove('pinned'));b.classList.add('pinned');try{localStorage.setItem('murta.county',c)}catch(e){}
      const form=document.getElementById('crew')||document.getElementById('join');
      if(now)now.textContent=form?`${c} County pinned. Pick it in the sign-up form below.`:`${c} County pinned.`;
      if(form)form.scrollIntoView(smooth());
      /* a page with the tour but no sign-up form (/tour): the form is on the home page */
      else if(location.pathname!=='/')location.href='/#crew';});});

  /* ---------- the Pit's entrances ---------- */
  $$('[data-pit-open]').forEach(b=>{if(!PIT){b.hidden=true;return}b.hidden=false;b.addEventListener('click',()=>PIT.open());});

  /* ---------- party mode ---------- */
  const rootEl=document.documentElement,partyBtn=$('#partyBtn'),soundBtn=$('#soundBtn');
  const cv=$('#confetti'),cx=cv&&cv.getContext('2d');let parts=[],craf=null,party=false;
  function sizeC(){if(!cv)return;cv.width=innerWidth;cv.height=innerHeight}sizeC();addEventListener('resize',sizeC);
  function spawn(n){for(let i=0;i<n;i++)parts.push({x:Math.random()*cv.width,y:-20-Math.random()*cv.height*.3,vx:(Math.random()-.5)*1.2,vy:1.5+Math.random()*2.5,r:Math.random()*Math.PI,vr:(Math.random()-.5)*.2,s:4+Math.random()*7,c:Math.random()<.7?HOT:(Math.random()<.5?GOLD:'#F7F4EC')})}
  function loop(){cx.clearRect(0,0,cv.width,cv.height);if(parts.length<160)spawn(4);parts=parts.filter(p=>p.y<cv.height+30);
    for(const p of parts){p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);cx.fillStyle=p.c;cx.globalAlpha=.9;cx.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);cx.restore();}
    if(party)craf=requestAnimationFrame(loop);}
  function setParty(on){party=on;rootEl.classList.toggle('party',on);if(partyBtn)partyBtn.setAttribute('aria-pressed',on);
    if(on&&!reduce&&cx){spawn(90);loop();}else{cancelAnimationFrame(craf);parts=[];if(cx)cx.clearRect(0,0,cv.width,cv.height);if(PIT&&PIT.isPlaying())PIT.stop();if(soundBtn)soundBtn.setAttribute('aria-pressed','false');}
    try{localStorage.setItem('murta.party',on?'1':'0')}catch(e){}}
  if(partyBtn)partyBtn.addEventListener('click',()=>setParty(!party));
  try{if(localStorage.getItem('murta.party')==='1')setParty(true)}catch(e){}
  if(soundBtn&&!PIT)soundBtn.remove();else if(soundBtn)soundBtn.addEventListener('click',()=>{if(PIT.isPlaying()){PIT.stop();soundBtn.setAttribute('aria-pressed','false');}else{PIT.boot();PIT.start();soundBtn.setAttribute('aria-pressed','true');}});
  const K=['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];let ki=0;
  addEventListener('keydown',e=>{if(document.documentElement.classList.contains('pit-open'))return;const k=e.key.length===1?e.key.toLowerCase():e.key;ki=(k===K[ki])?ki+1:(k===K[0]?1:0);if(ki===K.length){ki=0;setParty(true);}});
  let clicks=0,ct;const logo=$('#logo');if(logo)logo.addEventListener('click',e=>{clicks++;clearTimeout(ct);ct=setTimeout(()=>clicks=0,1500);if(clicks>=7){clicks=0;e.preventDefault();const tour=document.getElementById('tour');if(now)now.textContent='The crowd wants one more. Scroll down.';if(tour)tour.scrollIntoView(smooth());setParty(true);}});
  const hidden=$('#hiddenTrack'),liner=$('#liner');if(hidden&&liner)hidden.addEventListener('click',()=>liner.classList.toggle('show'));

  /* marquee: duplicate each lane so it loops */
  $$('[data-lane]').forEach(lane=>{lane.innerHTML+=lane.innerHTML;});
})();
