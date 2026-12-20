/*
 * Copyright (c) 2026 Vladimir Zolotov. All rights reserved.
 * View-only for evaluation (including hiring). No reuse, modification,
 * redistribution or commercial use without prior written permission.
 * See LICENSE in the repository root. Contact: vovcan283@gmail.com
 */
/* ═══ нижний кот-компаньон: ходит, сидит, моргает, спит, гладится ═══ */
(function(){
  const FR = {
    sit:   [' /\\_/\\','( o.o )',' /| |\\'],
    blink: [' /\\_/\\','( -.- )',' /| |\\'],
    walkA: [' /\\_/\\','( o.o )',' /| |\\'],
    walkB: [' /\\_/\\','( o.o )',' |\\ |/'],
    pet:   [' /\\_/\\','( ^.^ )',' /| |\\'],
    sleep: [' /\\_/\\','( -.- )',' /| |\\']
  };
  const PURRS = ['mrrp.', 'purrrrr…', '*довольный кот*', 'мяуууу.....', 'にゃ〜'];
  const wrap = document.createElement('div');
  wrap.className = 'acat'; wrap.id = 'acat';
  wrap.tabIndex = 0; wrap.title = 'погладить кота';
  wrap.setAttribute('role','button');
  wrap.setAttribute('aria-label','Кот-компаньон: погладить');
  wrap.innerHTML = '<pre class="acat-pre"></pre><span class="acat-z" hidden>z Z</span>';
  document.body.appendChild(wrap);
  const pre = wrap.querySelector('.acat-pre');
  const z = wrap.querySelector('.acat-z');

  let x = Math.min(innerWidth - 90, innerWidth * 0.62);
  let target = x, state = 'sit', stateT = 2.5, blinkT = 2, blinkOn = false, petT = 0;
  let lastInteract = Date.now(), cursorX = null, termOpen = false, hintOn = false;
  let walkPhase = 0, last = performance.now();

  function maxX(){ return Math.max(16, innerWidth - wrap.offsetWidth - 16); }
  function draw(){
    let f = FR.sit;
    if (state === 'pet') f = FR.pet;
    else if (state === 'sleep') f = FR.sleep;
    else if (state === 'walk') f = walkPhase < .5 ? FR.walkA : FR.walkB;
    else f = blinkOn ? FR.blink : FR.sit;
    pre.textContent = f.join('\n');
    wrap.classList.toggle('pet', state === 'pet');
    wrap.classList.toggle('sleep', state === 'sleep');
    z.hidden = state !== 'sleep';
    wrap.style.transform = 'translateX(' + x.toFixed(1) + 'px)';
  }
  function pickTarget(){
    if (termOpen){ target = 20; return; }
    if (cursorX !== null && Math.random() < .4) target = Math.min(maxX(), Math.max(16, cursorX - 24));
    else target = 16 + Math.random() * (maxX() - 16);
  }
  function interact(){ lastInteract = Date.now(); if (state === 'sleep'){ state = 'sit'; stateT = 2; } }
  ['mousemove','mousedown','keydown','touchstart','wheel'].forEach(ev =>
    addEventListener(ev, interact, { passive:true }));
  addEventListener('mousemove', e => { cursorX = e.clientX; }, { passive:true });
  addEventListener('resize', () => { x = Math.min(x, maxX()); target = Math.min(target, maxX()); draw(); });

  document.addEventListener('v:term', e => {
    termOpen = e.detail.open;
    if (termOpen){ state = 'walk'; pickTarget(); }
    else { state = 'sit'; stateT = 2; }
  });
  document.addEventListener('v:hint', e => {
    hintOn = e.detail.visible;
    wrap.classList.toggle('hide', hintOn);
  });

  function pet(e){
    interact();
    state = 'pet'; petT = .9;
    let n = (+localStorage.getItem('v_pet') || 0) + 1;
    localStorage.setItem('v_pet', n);
    const pl = $('petLabel');
    if (pl){ pl.textContent = 'pet.count = ' + n + ';'; pl.classList.remove('bump'); void pl.offsetWidth; pl.classList.add('bump'); }
    const h = document.createElement('span');
    h.className = 'acat-heart'; h.textContent = '♥';
    const r = wrap.getBoundingClientRect();
    h.style.left = (e && e.clientX ? e.clientX : r.left + r.width / 2) + 'px';
    h.style.top = (r.top - 6) + 'px';
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 950);
    if (n % 3 === 0) toast('🐾 ' + PURRS[Math.floor(Math.random() * PURRS.length)]);
    draw();
  }
  wrap.addEventListener('click', pet);
  wrap.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); pet(); } });

  if (RM){
    x = maxX(); state = 'sit'; draw();
    return;
  }
  function loop(t){
    const dt = Math.min(.05, (t - last) / 1000);
    last = t;
    if (state === 'pet'){
      petT -= dt;
      if (petT <= 0){ state = 'sit'; stateT = 2 + Math.random() * 4; }
    } else if (state === 'sleep'){
      /* спит, пока не разбудят */
    } else if (state === 'walk'){
      const speed = 46;
      const d = target - x;
      if (Math.abs(d) < 2){ x = target; state = 'sit'; stateT = 2.5 + Math.random() * 5; }
      else {
        x += Math.sign(d) * speed * dt;
        walkPhase = (walkPhase + dt * 3.2) % 1;
      }
    } else {
      stateT -= dt;
      blinkT -= dt;
      if (blinkT <= 0){ blinkOn = !blinkOn; blinkT = blinkOn ? .14 : 2 + Math.random() * 3.5; }
      if (stateT <= 0){ state = 'walk'; pickTarget(); }
    }
    if (state !== 'sleep' && Date.now() - lastInteract > 45000 && state !== 'pet'){
      state = 'sleep';
    }
    draw();
    requestAnimationFrame(loop);
  }
  draw();
  requestAnimationFrame(loop);
})();