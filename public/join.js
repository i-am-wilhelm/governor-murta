/* THE MEMBERSHIP SET (Issues · Steps, src/components/sections/MembershipSet.astro):
   the step in the middle of the screen lights up, the deck shows its screen,
   and the meter fills to it. Moved from the old /join page; the screens are
   now picked by each step's name instead of its position. */
(function(){
  document.querySelectorAll('[data-scrolly]').forEach(function(root){
    const steps=[...root.querySelectorAll('.step')];
    const screens=[...root.querySelectorAll('[data-screen]')];
    const meter=[...root.querySelectorAll('[data-meter] i')];
    const lbl=root.querySelector('[data-deck-label]'),trk=root.querySelector('[data-deck-track]');
    let cur=-1;
    function show(i){
      if(i===cur||!steps[i])return;cur=i;const s=steps[i];
      steps.forEach((x,k)=>x.classList.toggle('on',k===i));
      screens.forEach(x=>x.classList.toggle('on',x.dataset.screen===s.dataset.screenName));
      meter.forEach((m,k)=>m.classList.toggle('lit',k<=i));
      if(lbl)lbl.textContent=s.dataset.label||'';if(trk)trk.textContent='TRK '+String(i).padStart(2,'0');
    }
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)show(+e.target.dataset.step)}),{rootMargin:'-45% 0px -45% 0px'});
    steps.forEach(s=>io.observe(s));show(0);
  });
})();
