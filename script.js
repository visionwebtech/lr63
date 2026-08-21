/* =========================================================
   LR63 — V2 Tech-style interaction / animation script
   ========================================================= */
(() => {
  'use strict';

  /* ============================================
     BOOT SCREEN — Grand tech welcome
     ============================================ */
  const bootScreen = document.getElementById('bootScreen');
  const bootFill = document.getElementById('bootFill');
  const bootMsg = document.getElementById('bootMsg');
  const bootLog = document.getElementById('bootLog');

  function logLine(text, cls){
    const line = document.createElement('div');
    line.className = 'log-line ' + (cls||'');
    line.textContent = '> ' + text;
    bootLog.appendChild(line);
    bootLog.scrollTop = bootLog.scrollHeight;
  }

  const bootSteps = [
    {p: 12, log: 'SysCtl boot — initializing 18 systems', cls: ''},
    {p: 28, log: 'OK :: neural_net · online', cls: 'ok'},
    {p: 44, log: 'OK :: agent_runtime · online', cls: 'ok'},
    {p: 58, log: 'OK :: google_ads · api verified', cls: 'ok'},
    {p: 72, log: 'OK :: meta_ads · api verified', cls: 'ok'},
    {p: 84, log: 'OK :: hotstar_ott · inventory ready', cls: 'ok'},
    {p: 92, log: 'WARN :: coffee levels low', cls: 'warn'},
    {p: 96, log: 'WARN :: refilling coffee at LR63 HQ', cls: 'warn'},
    {p: 100, log: 'READY :: LR63 v3.6 — Welcome', cls: 'ok'},
  ];

  let loaded = false;
  function bootProgress(){
    bootSteps.forEach((step, i)=>{
      setTimeout(()=>{
        bootFill.style.width = step.p + '%';
        if (i+1 < bootSteps.length) bootMsg.textContent = bootSteps[i].log + ' …';
        else bootMsg.textContent = step.log;
        logLine(step.log, step.cls);
        if (i === bootSteps.length - 1){
          setTimeout(()=>{
            bootScreen.classList.add('gone');
            loaded = true;
          }, 700);
        }
      }, i * 380);
    });
  }
  setTimeout(bootProgress, 300);

  /* ============================================
     CUSTOM CURSOR
     ============================================ */
  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  let mx = 0, my = 0, rx = 0, ry = 0;
  let isHover = false;

  function onMove(e){
    mx = e.clientX; my = e.clientY;
    dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%,-50%)`;
    pushParticle(mx, my);
  }
  window.addEventListener('mousemove', onMove);

  function tickRing(){
    rx += (mx - rx) * 0.18;
    ry += (my - ry) * 0.18;
    ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%,-50%)`;
    requestAnimationFrame(tickRing);
  }
  tickRing();

  window.addEventListener('mousedown', ()=> document.body.classList.add('cursor-down'));
  window.addEventListener('mouseup', ()=> document.body.classList.remove('cursor-down'));

  function bindHover(){
    document.querySelectorAll('a, button, [data-magnet], [data-tilt]').forEach(el=>{
      el.addEventListener('mouseenter', ()=>{ isHover = true; document.body.classList.add('cursor-hover'); });
      el.addEventListener('mouseleave', ()=>{ isHover = false; document.body.classList.remove('cursor-hover'); });
    });
  }
  bindHover();
  setTimeout(bindHover, 1500);

  /* ============================================
     MOUSE TRAIL (canvas particles)
     ============================================ */
  const canvas = document.getElementById('trail');
  const ctx = canvas.getContext('2d');
  let w = 0, h = 0;
  function resize(){ w = canvas.width = window.innerWidth*devicePixelRatio; h = canvas.height = window.innerHeight*devicePixelRatio; canvas.style.width = window.innerWidth+'px'; canvas.style.height = window.innerHeight+'px'; }
  resize(); window.addEventListener('resize', resize);

  const particles = [];
  function pushParticle(x, y){
    if (isHover){
      particles.push({x:x*devicePixelRatio, y:y*devicePixelRatio, vx:(Math.random()-.5)*2.4, vy:(Math.random()-.5)*2.4, life:1, size: (Math.random()*2+1.5)*devicePixelRatio, hue: 290 + Math.random()*60});
    } else {
      particles.push({x:x*devicePixelRatio, y:y*devicePixelRatio, vx:(Math.random()-.5)*1, vy:(Math.random()-.5)*1, life:1, size: (Math.random()*1.5+1)*devicePixelRatio, hue: 180 + Math.random()*90});
    }
    if (particles.length > 220) particles.shift();
  }
  function draw(){
    ctx.clearRect(0,0,w,h);
    ctx.globalCompositeOperation = 'lighter';
    for (let i = particles.length - 1; i >= 0; i--){
      const p = particles[i];
      p.life -= 0.018;
      p.x += p.vx; p.y += p.vy; p.vy += 0.02;
      if (p.life <= 0){ particles.splice(i,1); continue; }
      ctx.beginPath();
      const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size*6);
      grad.addColorStop(0, `hsla(${p.hue}, 100%, 70%, ${p.life*0.7})`);
      grad.addColorStop(1, `hsla(${p.hue}, 100%, 50%, 0)`);
      ctx.fillStyle = grad;
      ctx.arc(p.x, p.y, p.size*6, 0, Math.PI*2);
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }
  draw();

  /* ============================================
     CODE RAIN (hero only)
     ============================================ */
  const rain = document.getElementById('codeRain');
  const rainCtx = rain ? rain.getContext('2d') : null;
  let rw = 0, rh = 0;
  function resizeRain(){
    if (!rain) return;
    const rect = rain.parentElement.getBoundingClientRect();
    rw = rain.width = rect.width * devicePixelRatio;
    rh = rain.height = rect.height * devicePixelRatio;
    rain.style.width = rect.width + 'px';
    rain.style.height = rect.height + 'px';
  }
  resizeRain(); window.addEventListener('resize', resizeRain);

  const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノ<>=/{}[]*&^%$#@!░▒▓';
  function makeDrops(){
    const drops = [];
    const n = 50;
    for (let i = 0; i < n; i++){
      drops.push({
        x: Math.random() * rw,
        y: Math.random() * rh - rh,
        speed: (Math.random() * 1.4 + 0.4) * devicePixelRatio,
        size: (Math.random() * 14 + 10) * devicePixelRatio,
        alpha: Math.random() * 0.5 + 0.15,
        hue: Math.random() < 0.7 ? 195 : 320
      });
    }
    return drops;
  }
  let drops = makeDrops();

  function drawRain(){
    if (!rainCtx) return;
    rainCtx.clearRect(0,0,rw,rh);
    rainCtx.font = '14px monospace';
    drops.forEach(d => {
      const char = chars[Math.floor(Math.random()*chars.length)];
      rainCtx.fillStyle = `hsla(${d.hue}, 100%, 65%, ${d.alpha})`;
      rainCtx.fillText(char, d.x, d.y);
      d.y += d.speed;
      if (d.y > rh){
        d.y = -20;
        d.x = Math.random() * rw;
      }
    });
    requestAnimationFrame(drawRain);
  }
  drawRain();

  /* ============================================
     MAGNETIC HOVER
     ============================================ */
  document.querySelectorAll('[data-magnet]').forEach(el=>{
    const strength = 0.25;
    el.addEventListener('mousemove', (e)=>{
      const r = el.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width/2);
      const y = e.clientY - (r.top + r.height/2);
      el.style.transform = `translate(${x*strength}px, ${y*strength}px)`;
    });
    el.addEventListener('mouseleave', ()=>{
      el.style.transform = `translate(0,0)`;
    });
  });

  /* ============================================
     3D TILT
     ============================================ */
  document.querySelectorAll('[data-tilt]').forEach(el=>{
    const max = 8;
    el.addEventListener('mousemove', (e)=>{
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const rx = (py - 0.5) * -max;
      const ry = (px - 0.5) * max;
      el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
    });
    el.addEventListener('mouseleave', ()=>{
      el.style.transform = `perspective(900px) rotateX(0) rotateY(0) translateY(0)`;
    });
  });

  /* ============================================
     REVEAL OBSERVER
     ============================================ */
  const reveals = document.querySelectorAll('.reveal, .reveal-line, .split-line, .transform-step, .ts-num');
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(en=>{
      if (en.isIntersecting){
        const d = +en.target.dataset.delay || 0;
        if (en.target.classList.contains('split-line')){
          const parent = en.target.closest('.section-title');
          if (parent && !parent.classList.contains('in')){
            parent.classList.add('in');
          }
        }
        setTimeout(()=> en.target.classList.add('in'), d*120);
        io.unobserve(en.target);
      }
    });
  }, {threshold: 0.15, rootMargin: '0px 0px -80px 0px'});
  reveals.forEach(el=> io.observe(el));

  window.addEventListener('load', ()=>{
    document.querySelectorAll('.reveal-line').forEach((el, i)=>{
      const d = +el.dataset.delay || 0;
      setTimeout(()=> el.classList.add('in'), d*120 + 200);
    });
  });

  /* ============================================
     TYPEWRITER LOOP (hero sub)
     ============================================ */
  const typeEl = document.getElementById('typeLine');
  const phrases = [
    'AI agents that scale.',
    'Google Ads that convert.',
    'Meta Ads that go viral.',
    'OTT ads that capture viewers.',
    'Brands that dominate.',
  ];
  let pi = 0, ci = 0, deleting = false;
  function typeLoop(){
    if (!typeEl) return;
    const word = phrases[pi];
    if (!deleting){
      typeEl.textContent = word.slice(0, ci+1);
      ci++;
      if (ci === word.length){
        deleting = true;
        setTimeout(typeLoop, 1600);
        return;
      }
    } else {
      typeEl.textContent = word.slice(0, ci-1);
      ci--;
      if (ci === 0){
        deleting = false;
        pi = (pi+1) % phrases.length;
      }
    }
    setTimeout(typeLoop, deleting ? 30 : 60);
  }
  setTimeout(typeLoop, 1200);

  /* ============================================
     KICKER TEXT GLITCH LOOP
     ============================================ */
  const kicker = document.getElementById('kickerTyping');
  const kickerPhrases = ['Creative × Performance × AI', '// ads.deploy()', '// agent.run()', '// scale.execute()'];
  let ki = 0;
  function kickerLoop(){
    if (!kicker) return;
    kicker.style.opacity = 0;
    setTimeout(()=>{
      kicker.textContent = kickerPhrases[ki % kickerPhrases.length];
      kicker.style.opacity = 1;
      ki++;
    }, 250);
  }
  setInterval(kickerLoop, 3500);

  /* ============================================
     NAV + MOBILE
     ============================================ */
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', ()=>{
    if (window.scrollY > 40) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  });
  const tog = document.getElementById('navToggle');
  const links = document.querySelector('.nav-links');
  if (tog && links){
    tog.addEventListener('click', ()=> links.classList.toggle('open'));
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', ()=> links.classList.remove('open')));
  }

  /* ============================================
     PARALLAX
     ============================================ */
  const parallaxEls = document.querySelectorAll('[data-parallax]');
  window.addEventListener('scroll', ()=>{
    const y = window.scrollY;
    parallaxEls.forEach(el=>{
      const speed = parseFloat(el.dataset.parallax) || 0.3;
      el.style.transform = `translate3d(0, ${-y*speed*0.15}px, 0) scale(${1 + y*speed*0.0004})`;
    });
  }, {passive:true});

  /* ============================================
     COUNTERS
     ============================================ */
  const counters = document.querySelectorAll('[data-count]');
  const counterIO = new IntersectionObserver((entries)=>{
    entries.forEach(en=>{
      if (en.isIntersecting){
        const el = en.target;
        const target = +el.dataset.count;
        const dur = 1800;
        const start = performance.now();
        function step(now){
          const t = Math.min((now-start)/dur, 1);
          const eased = 1 - Math.pow(1-t, 3);
          el.textContent = Math.round(target * eased);
          if (t < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
        counterIO.unobserve(el);
      }
    });
  }, {threshold: 0.4});
  counters.forEach(c=> counterIO.observe(c));

  /* ============================================
     GLITCH TRIGGER ON HERO TITLE (periodic)
     ============================================ */
  const glitch = document.querySelector('.glitch');
  if (glitch){
    setInterval(()=>{
      glitch.classList.add('glitching');
      setTimeout(()=> glitch.classList.remove('glitching'), 600);
    }, 5000);
  }

})();
