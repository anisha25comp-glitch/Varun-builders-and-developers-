(() => {
  const $ = (s, c=document) => c.querySelector(s);
  const $$ = (s, c=document) => [...c.querySelectorAll(s)];

  // Reveal as soon as the first hero image is ready (or after 1.8s at most),
  // instead of waiting for window 'load', which waits for every image on the page.
  let revealed = false;
  const reveal = () => {
    if (revealed) return;
    revealed = true;
    setTimeout(() => $('.page-loader')?.classList.add('loaded'), 250);
    setTimeout(() => document.body.classList.add('ready'), 450);
  };
  const heroImg = $('.hero-media img.is-active, .hero-media img');
  if (heroImg && !heroImg.complete) {
    heroImg.addEventListener('load', reveal, { once: true });
    heroImg.addEventListener('error', reveal, { once: true });
  } else {
    reveal();
  }
  setTimeout(reveal, 1800);
  window.addEventListener('load', reveal, { once: true });


  const heroVideo=$('.hero-video');
  if(heroVideo){
    const showFallback=()=>{heroVideo.style.display='none';};
    heroVideo.addEventListener('error',showFallback);
    heroVideo.querySelector('source')?.addEventListener('error',showFallback);
    heroVideo.play().catch(()=>{});
  }

  const menuBtn = $('.menu-btn');
  const menu = $('.menu-panel');
  const menuClose = $('.menu-close');
  const toggleMenu = (force) => {
    if(!menu) return;
    const shouldOpen = typeof force === 'boolean' ? force : !menu.classList.contains('open');
    menu.classList.toggle('open', shouldOpen);
    menu.setAttribute('aria-hidden', String(!shouldOpen));
    document.body.classList.toggle('menu-open', shouldOpen);
    document.body.style.overflow = shouldOpen ? 'hidden' : '';
    menuBtn?.setAttribute('aria-expanded', String(shouldOpen));
  };
  menuBtn?.addEventListener('click', () => toggleMenu(true));
  menuClose?.addEventListener('click', () => toggleMenu(false));
  $$('.menu-panel a').forEach(a => a.addEventListener('click', () => toggleMenu(false)));
  document.addEventListener('keydown', e => { if(e.key === 'Escape' && menu?.classList.contains('open')) toggleMenu(false); });

  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('is-visible');
      if (e.target.classList.contains('stat')) animateCount(e.target);
      io.unobserve(e.target);
    }
  }), {threshold:.15});
  $$('.reveal,.reveal-up,.image-reveal,.stat').forEach(el => io.observe(el));

  // Why Us uses its own observer so every row animates as a distinct editorial beat.
  const whyRows = $$('.why-us__row');
  if(whyRows.length){
    const whyIO = new IntersectionObserver(entries => entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('is-visible');
        whyIO.unobserve(entry.target);
      }
    }), {threshold:.28, rootMargin:'0px 0px -6% 0px'});
    whyRows.forEach(row => whyIO.observe(row));
  }

  function animateCount(stat){
    const el = $('[data-count]', stat); if(!el || el.dataset.done) return;
    el.dataset.done='1'; const end=Number(el.dataset.count); const decimals=Number(el.dataset.decimals||0); const start=performance.now(); const dur=1500;
    const tick=t=>{const p=Math.min(1,(t-start)/dur); const eased=1-Math.pow(1-p,3); const value=end*eased; el.textContent=decimals ? value.toFixed(decimals) : Math.round(value); if(p<1)requestAnimationFrame(tick)}; requestAnimationFrame(tick);
  }



  // Archevo-style Featured Projects sticky scroll animation — all devices.
  const projectCards = $$('.project-card.sticky-project');
  function animateProjectStack(){
    if(!projectCards.length) return;
    const small = window.innerWidth <= 1000;
    const phone = window.innerWidth <= 700;
    const vh = window.innerHeight;

    projectCards.forEach((card, i) => {
      // Keep later cards stacking above earlier ones no matter how many are added
      // (the CSS nth-child rules only cover a fixed range as a paint-time fallback).
      card.style.zIndex = String(i + 1);

      const r = card.getBoundingClientRect();
      const enterDistance = small ? vh * .88 : vh * .78;
      const enter = Math.max(0, Math.min(1, (vh - r.top) / enterDistance));
      const active = r.top <= vh * (small ? .72 : .58) && r.bottom >= vh * .22;
      card.classList.toggle('is-project-active', active || enter > (small ? .58 : .72));

      // As the next panel arrives, the current panel recedes underneath it.
      const next = projectCards[i+1];
      let cover = 0;
      if(next){
        const nr = next.getBoundingClientRect();
        cover = Math.max(0, Math.min(1, (vh - nr.top) / vh));
      }
      const recede = phone ? .022 : (small ? .028 : .035);
      const scale = 1 - cover * recede;
      const y = -cover * (phone ? 10 : (small ? 14 : 18));
      card.style.transform = `translate3d(0,${y}px,0) scale(${scale})`;
      card.style.filter = `brightness(${1-cover*(phone?.10:(small?.13:.16))})`;

      const image = $('.project-image', card);
      const img = $('.project-image img', card);
      const meta = $('.project-meta', card);
      const reveal = Math.max(0, Math.min(1, enter * (small ? 1.12 : 1.25)));

      if(image){
        // Keep the image edge-to-edge throughout the transition so the panel
        // background can never flash through as a black band.
        image.style.clipPath = 'inset(0% 0% 0% 0%)';
      }
      if(img){
        const startScale = phone ? 1.075 : (small ? 1.09 : 1.12);
        img.style.transform = `scale(${startScale - reveal*(startScale-1)}) translate3d(0,${(1-reveal)*(phone?1.2:2.5)}%,0)`;
      }
      if(meta){
        const metaReveal = Math.max(0, Math.min(1, (enter-(small?.06:.14))/(small?.62:.58)));
        const travel = phone ? 28 : (small ? 38 : 54);
        meta.style.opacity = String(.16 + metaReveal*.84);
        meta.style.transform = `translate3d(0,${(1-metaReveal)*travel}px,0)`;
      }
    });
  }

  let lastY=0;
  const heroShell=$('#heroShell');
  const hero=$('.hero');
  const heroMedia=$('.hero-video') || $('.hero-fallback');
  const heroFallbacks=$$('.hero-fallback');
  const heroCopy=$('.hero-copy');
  const heroDescription=$('.hero-description');
  const heroShade=$('.hero-shade');
  const latestProject=$('.latest-project');
  const teamTrack=$('.team-track');

  function onScroll(){
    const y=window.scrollY;
    animateProjectStack();
    if(heroShell && hero){
      const r=heroShell.getBoundingClientRect();
      const max=Math.max(1,heroShell.offsetHeight-window.innerHeight);
      const p=Math.max(0,Math.min(1,-r.top/max));
      const scale=1.025+(p*.055);
      const move=-p*2.4;
      if(heroMedia) heroMedia.style.transform=`scale(${scale}) translate3d(0,${move}%,0)`;
      heroFallbacks.forEach(el=>{ el.style.transform=`scale(${scale}) translate3d(0,${move}%,0)`; });
      if(heroCopy){ heroCopy.style.transform=`translate3d(0,${-p*68}px,0)`; heroCopy.style.opacity=String(1-p*.62); }
      if(heroDescription){
        if(p>.01){ heroDescription.style.transform=`translate3d(0,${-p*36}px,0)`; heroDescription.style.opacity=String(Math.max(0,1-p*.82)); }
        else { heroDescription.style.removeProperty('transform'); heroDescription.style.removeProperty('opacity'); }
      }
      if(latestProject){
        if(p>.01){ latestProject.style.opacity=String(Math.max(0,1-p*.65)); }
        else { latestProject.style.removeProperty('opacity'); }
      }
      if(heroShade){ heroShade.style.background=`linear-gradient(180deg,rgba(8,12,12,${.58+p*.12}) 0%,rgba(8,12,12,${.24+p*.12}) 37%,rgba(8,12,12,${.37+p*.15}) 62%,rgba(8,12,12,${.73+p*.16}) 100%),linear-gradient(90deg,rgba(5,8,8,.28),rgba(5,8,8,.02) 62%,rgba(5,8,8,.2))`; }
      hero.classList.toggle('is-scrolling',p>.02);
    }

    lastY=y;
  }
  let onScrollTicking=false;
  function requestOnScroll(){
    if(onScrollTicking) return;
    onScrollTicking=true;
    requestAnimationFrame(()=>{ onScroll(); onScrollTicking=false; });
  }
  addEventListener('scroll', requestOnScroll, {passive:true}); onScroll();
  addEventListener('resize', animateProjectStack, {passive:true});
  addEventListener('load', animateProjectStack, {once:true});

  // Mobile hero guide geometry: keep both lines safely below the title.
  const heroMiddleLine=$('.hero-line--middle');
  const heroVerticalLine=$('.hero-line--vertical');
  const heroTitle=$('.hero-title');
  function placeMobileHeroGuides(){
    if(!hero || !heroTitle || !heroMiddleLine || !heroVerticalLine) return;
    if(window.innerWidth<=700){
      const heroRect=hero.getBoundingClientRect();
      const titleRect=heroTitle.getBoundingClientRect();
      const lineTop=Math.round(titleRect.bottom-heroRect.top+38);
      heroMiddleLine.style.top=lineTop+'px';
      heroVerticalLine.style.top=lineTop+'px';
      heroVerticalLine.style.bottom='0';
      heroVerticalLine.style.height='auto';
    } else {
      heroMiddleLine.style.removeProperty('top');
      heroVerticalLine.style.removeProperty('top');
      heroVerticalLine.style.removeProperty('bottom');
      heroVerticalLine.style.removeProperty('height');
    }
  }
  placeMobileHeroGuides();
  window.addEventListener('resize',placeMobileHeroGuides,{passive:true});
  window.addEventListener('load',()=>{
    placeMobileHeroGuides();
    if(document.fonts?.ready) document.fonts.ready.then(placeMobileHeroGuides);
  });

  // Our Team carousel — three visible on desktop, two on tablet, one-plus on mobile.
  const teamViewport=$('.team-viewport');
  const teamPrev=$('#teamPrev');
  const teamNext=$('#teamNext');
  let teamIndex=0;
  function teamVisibleCount(){
    if(window.innerWidth<=700) return 1;
    if(window.innerWidth<=1000) return 2;
    return 3;
  }
  function updateTeamCarousel(animate=true){
    if(!teamTrack || !teamViewport) return;
    const cards=$$('.team-card');
    if(!cards.length) return;
    const gap=parseFloat(getComputedStyle(teamTrack).gap)||0;
    const step=cards[0].getBoundingClientRect().width+gap;
    const maxIndex=Math.max(0,cards.length-teamVisibleCount());
    teamIndex=Math.max(0,Math.min(maxIndex,teamIndex));
    if(!animate) teamTrack.style.transition='none';
    teamTrack.style.transform=`translate3d(${-teamIndex*step}px,0,0)`;
    if(!animate) requestAnimationFrame(()=>teamTrack.style.removeProperty('transition'));
    if(teamPrev) teamPrev.disabled=teamIndex===0;
    if(teamNext) teamNext.disabled=teamIndex===maxIndex;
  }
  teamPrev?.addEventListener('click',()=>{ teamIndex--; updateTeamCarousel(); });
  teamNext?.addEventListener('click',()=>{ teamIndex++; updateTeamCarousel(); });
  let teamTouchStartX=null;
  teamViewport?.addEventListener('touchstart',e=>{ teamTouchStartX=e.touches[0]?.clientX ?? null; },{passive:true});
  teamViewport?.addEventListener('touchend',e=>{
    if(teamTouchStartX===null) return;
    const dx=(e.changedTouches[0]?.clientX ?? teamTouchStartX)-teamTouchStartX;
    if(Math.abs(dx)>45){ teamIndex += dx<0 ? 1 : -1; updateTeamCarousel(); }
    teamTouchStartX=null;
  },{passive:true});
  updateTeamCarousel(false);
  window.addEventListener('resize',()=>updateTeamCarousel(false),{passive:true});

  const dot=$('.cursor-dot'); if(dot && matchMedia('(pointer:fine)').matches){ addEventListener('pointermove',e=>{dot.style.left=e.clientX+'px';dot.style.top=e.clientY+'px'}); }

  $$('.magnetic').forEach(el=>{ el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(); const x=(e.clientX-r.left-r.width/2)*.12, y=(e.clientY-r.top-r.height/2)*.12; el.style.transform=`translate(${x}px,${y}px)`}); el.addEventListener('pointerleave',()=>el.style.transform=''); });
})();

/* V2: keep the hero copy stack correctly spaced regardless of window height
   or how long the (CMS-editable) description text is. */
(() => {
  const hero = document.querySelector('.hero');
  const description = document.querySelector('.hero-description');
  const card = document.querySelector('.latest-project');
  const heroCopy = document.querySelector('.hero-copy');
  const lineMiddle = document.querySelector('.hero-line--middle');
  const lineVertical = document.querySelector('.hero-line--vertical');
  const GAP = 25;

  const alignHeroLowerBlocks = () => {
    if (!hero || !description || !card) return;

    hero.classList.remove('hero-lower-aligned');
    card.style.top = '';

    if (window.innerWidth > 1000) {
      // Desktop: description and card are independently bottom-anchored at a
      // fixed 25px via CSS. The divider line and title bottom-offset are
      // derived here from whichever of description/card is actually taller,
      // so a longer description (edited via the CMS) never collides with
      // the line or the title above it.
      const rowHeight = Math.max(description.offsetHeight, card.offsetHeight);
      const lineOffset = GAP + rowHeight + GAP;
      const titleOffset = lineOffset + GAP;
      if (lineMiddle) lineMiddle.style.top = `calc(100% - ${lineOffset}px)`;
      if (lineVertical) lineVertical.style.top = `calc(100% - ${lineOffset}px)`;
      if (heroCopy) heroCopy.style.bottom = `${titleOffset}px`;
      return;
    }

    // Mobile/tablet: description and card sit side-by-side, independently
    // bottom-anchored via CSS (see responsive.css's "V3 FINAL MOBILE HERO
    // LOWER ROW" block) — no JS positioning needed, just clear any desktop
    // inline overrides.
    if (heroCopy) heroCopy.style.bottom = '';
    if (lineMiddle) lineMiddle.style.top = '';
    if (lineVertical) lineVertical.style.top = '';
  };

  const scheduleAlignment = () => requestAnimationFrame(() => requestAnimationFrame(alignHeroLowerBlocks));

  window.addEventListener('load', scheduleAlignment, { once: true });
  window.addEventListener('resize', scheduleAlignment);
  window.addEventListener('orientationchange', scheduleAlignment);

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(scheduleAlignment).catch(() => {});
  }

  if (hero && 'ResizeObserver' in window) {
    const observer = new ResizeObserver(scheduleAlignment);
    observer.observe(hero);
  }


  // Brand film: custom 16:9 thumbnail + play interaction
  const brandFilm=document.querySelector('.brand-film__frame');
  if(brandFilm){
    const filmPoster=brandFilm.querySelector('.brand-film__poster');
    const youtubeId=brandFilm.dataset.youtubeId;

    if(youtubeId && filmPoster){
      filmPoster.addEventListener('click',()=>{
        const iframe=document.createElement('iframe');
        iframe.className='brand-film__youtube';
        iframe.src=`https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1`;
        iframe.title='Varun Developers brand film';
        iframe.setAttribute('allow','autoplay; encrypted-media; picture-in-picture');
        iframe.setAttribute('allowfullscreen','');
        iframe.setAttribute('frameborder','0');
        brandFilm.insertBefore(iframe,filmPoster);
        filmPoster.classList.add('is-hidden');
      },{once:true});
    } else {
      const filmVideo=brandFilm.querySelector('video');
      if(filmVideo && filmPoster){
        const startFilm=()=>{
          filmPoster.classList.add('is-hidden');
          filmVideo.controls=true;
          filmVideo.play().catch(()=>{
            filmPoster.classList.remove('is-hidden');
            filmVideo.controls=false;
          });
        };
        filmPoster.addEventListener('click',startFilm);
        filmVideo.addEventListener('ended',()=>{
          filmVideo.controls=false;
          filmPoster.classList.remove('is-hidden');
        });
        filmVideo.addEventListener('error',()=>{
          filmVideo.controls=false;
          filmPoster.classList.remove('is-hidden');
        });
      }
    }
  }
})();

/* Contact page lead form: AJAX submit + a fresh nonce/timestamp fetched on
   load so the form still works correctly when the page markup itself is
   served from a cached snapshot (admin-ajax.php is never cached). */
(() => {
  const form = document.querySelector('#contact-lead-form');
  if (!form) return;

  const submitBtn = form.querySelector('button[type="submit"]');
  const nonceField = form.querySelector('input[name="vd_lead_nonce"]');
  const tsField = form.querySelector('input[name="vd_lead_ts"]');
  const btnLabel = submitBtn ? submitBtn.innerHTML : '';
  const ajaxUrl = window.vdLeadForm?.ajaxUrl;

  let statusEl = form.querySelector('.form-status');
  if (!statusEl) {
    statusEl = document.createElement('p');
    statusEl.className = 'form-status';
    statusEl.setAttribute('role', 'status');
    form.appendChild(statusEl);
  }

  const setStatus = (message, type) => {
    statusEl.textContent = message;
    statusEl.className = type ? `form-status form-status--${type}` : 'form-status';
  };

  const refreshToken = () => {
    if (!ajaxUrl) return;
    fetch(`${ajaxUrl}?action=vd_lead_form_token`)
      .then(r => r.json())
      .then(res => {
        if (res?.success) {
          if (nonceField) nonceField.value = res.data.nonce;
          if (tsField) tsField.value = res.data.timestamp;
        }
      })
      .catch(() => {});
  };
  refreshToken();

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!ajaxUrl || submitBtn?.disabled) return;

    setStatus('');
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.classList.add('is-loading');
      submitBtn.innerHTML = '<span class="btn-spinner"></span> Sending…';
    }

    const data = new FormData(form);
    data.append('action', 'vd_submit_lead');

    fetch(ajaxUrl, { method: 'POST', body: data })
      .then(r => r.json())
      .then(res => {
        if (res?.success) {
          setStatus(res.data?.message || 'Thanks — your message has been sent.', 'success');
          form.reset();
          refreshToken();
        } else {
          setStatus(res?.data?.message || 'Something went wrong. Please try again.', 'error');
        }
      })
      .catch(() => {
        setStatus('Something went wrong. Please check your connection and try again.', 'error');
      })
      .finally(() => {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.classList.remove('is-loading');
          submitBtn.innerHTML = btnLabel;
        }
      });
  });
})();
